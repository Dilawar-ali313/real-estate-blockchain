import API from "@/lib/api";
import { useState } from "react";
import {
  FileText,
  MapPin,
  Maximize,
  Upload,
  Loader2,
  CheckCircle2,
} from "lucide-react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";

const Register = () => {
  const { toast } = useToast();

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const [formData, setFormData] = useState({
    propertyAddress: "",
    city: "",
    state: "",
    zipCode: "",
    propertySize: "",
    description: "",
  });

  const [documents, setDocuments] = useState<File[]>([]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // 🔥 FINAL SUBMIT HANDLER
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const fd = new FormData();

      fd.append("propertyAddress", formData.propertyAddress);
      fd.append("city", formData.city);
      fd.append("state", formData.state);
      fd.append("zipCode", formData.zipCode);
      fd.append("propertySize", formData.propertySize);
      fd.append("description", formData.description);

      // ✅ VERY IMPORTANT (multer needs this)
      documents.forEach((file) => {
        fd.append("documents", file);
      });

      // ❌ headers mat do (API interceptor already karta hai)
      await API.post("/property/register", fd);

      setIsSuccess(true);
      toast({
        title: "Property Registered",
        description: "Property saved in database successfully",
      });
    } catch (err: any) {
      console.log("x frontend error:", err.response?.data || err);
      toast({
        title: "Error",
        description:
          err.response?.data?.message || "Property registration failed",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  /* ================= SUCCESS SCREEN ================= */
  if (isSuccess) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="pt-24 pb-16">
          <div className="container mx-auto px-4">
            <div className="max-w-lg mx-auto text-center">
              <div className="w-20 h-20 rounded-full bg-success/20 flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-10 h-10 text-success" />
              </div>

              <h1 className="text-3xl font-black text-primary mb-4">
                Property Registered!
              </h1>

              <p className="text-muted-foreground mb-8">
                Your property has been successfully registered.
              </p>

              <Button
                variant="netflix"
                size="lg"
                onClick={() => {
                  setIsSuccess(false);
                  setFormData({
                    propertyAddress: "",
                    city: "",
                    state: "",
                    zipCode: "",
                    propertySize: "",
                    description: "",
                  });
                  setDocuments([]);
                }}
              >
                Register Another Property
              </Button>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  /* ================= FORM SCREEN ================= */
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <div className="bg-card rounded-lg p-8 border border-border">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Address */}
                <div>
                  <Label className="flex items-center gap-2">
                    <MapPin className="w-4 h-4" />
                    Property Address
                  </Label>
                  <Input
                    name="propertyAddress"
                    value={formData.propertyAddress}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* City / State / Zip */}
                <div className="grid grid-cols-3 gap-4">
                  <Input
                    name="city"
                    placeholder="City"
                    value={formData.city}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="state"
                    placeholder="State"
                    value={formData.state}
                    onChange={handleChange}
                    required
                  />
                  <Input
                    name="zipCode"
                    placeholder="Zip"
                    value={formData.zipCode}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Size */}
                <div>
                  <Label className="flex items-center gap-2">
                    <Maximize className="w-4 h-4" />
                    Property Size (sq ft)
                  </Label>
                  <Input
                    type="number"
                    name="propertySize"
                    value={formData.propertySize}
                    onChange={handleChange}
                    required
                  />
                </div>

                {/* Description */}
                <div>
                  <Label>Description</Label>
                  <Textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                  />
                </div>

                {/* Documents */}
                <div>
                  <Label className="flex items-center gap-2">
                    <Upload className="w-4 h-4" />
                    Upload Documents
                  </Label>
                  <input
                    type="file"
                    name="documents"   // 🔥 THIS FIXES MULTER
                    multiple
                    onChange={(e) =>
                      setDocuments(
                        e.target.files ? Array.from(e.target.files) : []
                      )
                    }
                    required
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  variant="netflix"
                  className="w-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <FileText className="w-4 h-4" />
                      Register Property
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Register;