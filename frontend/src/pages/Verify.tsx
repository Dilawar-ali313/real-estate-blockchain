import { useState } from "react";
import {
  Search,
  CheckCircle2,
  AlertCircle,
  MapPin,
  Maximize,
  User,
  Calendar,
  ExternalLink,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import API from "@/lib/api";

interface VerificationResult {
  propertyId: string;
  owner: string;
  address: string;
  city: string;
  size: string;
  registeredDate: string;
  txHash: string;
}

const Verify = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [notFound, setNotFound] = useState(false);

const handleSearch = async (e: React.FormEvent) => {
  e.preventDefault();
  setIsSearching(true);
  setResult(null);
  setNotFound(false);

  try {
    const res = await API.get(`/property/verify?q=${searchQuery}`);
    const p = res.data;

    setResult({
      propertyId: p.propertyId,
      owner: p.ownerWallet,
      address: p.propertyAddress,
      city: `${p.city}, ${p.state} ${p.zipCode}`,
      size: `${p.propertySize} sq ft`,
      registeredDate: new Date(p.createdAt).toDateString(),
      txHash: p.hash,
    });

  } catch (err) {
    setNotFound(true);
  } finally {
    setIsSearching(false);
  }
};


  /* UI SAME — neeche ka JSX unchanged */
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">

            {/* Header */}
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/10 text-success text-sm font-semibold mb-4">
                <Search className="w-4 h-4" />
                Ownership Verification
              </div>
              <h1 className="text-3xl md:text-5xl font-black text-primary mb-4">
                Verify Property Ownership
              </h1>
              <p className="text-muted-foreground">
                Search by property ID, address, or wallet address
              </p>
            </div>

            {/* Search */}
            <form onSubmit={handleSearch} className="mb-10">
              <div className="flex gap-3">
                <div className="flex-1 relative">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5" />
                  <Input
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Enter property ID, address, or wallet..."
                    className="pl-12 h-14"
                    required
                  />
                </div>
                <Button type="submit" variant="netflix" size="lg">
                  {isSearching ? "Searching..." : "Verify"}
                </Button>
              </div>
            </form>

            {/* Not Found */}
            {notFound && (
              <div className="bg-card p-8 text-center border border-destructive/30">
                <AlertCircle className="w-10 h-10 text-destructive mx-auto mb-3" />
                <h3 className="text-xl font-bold">Property Not Found</h3>
              </div>
            )}

            {/* VERIFIED RESULT */}
            {result && (
              <div className="bg-card border rounded-lg overflow-hidden">
                <div className="bg-success/10 px-6 py-4 flex gap-3">
                  <CheckCircle2 className="text-success" />
                  <div>
                    <div className="font-bold text-success">
                      Ownership Verified
                    </div>
                    <div className="text-sm text-muted-foreground">
                      Property is registered on blockchain
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div>
                    <div className="text-xs uppercase">Property ID</div>
                    <div className="font-mono text-accent font-bold">
                      {result.propertyId}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase">Owner Wallet</div>
                    <div className="break-all">{result.owner}</div>
                  </div>

                  <div>
                    <div className="text-xs uppercase">Address</div>
                    <div>{result.address}</div>
                    <div className="text-sm text-muted-foreground">
                      {result.city}
                    </div>
                  </div>

                  <div>
                    <div className="text-xs uppercase">Property Size</div>
                    <div>{result.size}</div>
                  </div>

                  <div>
                    <div className="text-xs uppercase">Registration Date</div>
                    <div>{result.registeredDate}</div>
                  </div>

                  <div className="pt-4 border-t">
                    <div className="text-xs uppercase mb-1">
                      Transaction Hash
                    </div>
                    <div className="flex gap-2 text-accent break-all">
                      {result.txHash}
                      <ExternalLink className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Verify;