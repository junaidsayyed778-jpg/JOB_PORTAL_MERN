import React, { useState, useEffect } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button"; // Shadcn UI Button
import { Input } from "@/components/ui/input"; // Shadcn UI Input
import { Textarea } from "@/components/ui/textarea"; // Shadcn UI Textarea
import { Label } from "@/components/ui/label"; // Shadcn UI Label
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert"; // Shadcn UI Alert
import { Loader2 } from "lucide-react"; // Spinner icon

const PostApplication = () => {
  const { jobId } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    coverLetter: "",
  });

  const [resume, setResume] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);

  // State for job details
  const [jobDetails, setJobDetails] = useState(null);
  const [fetchingJob, setFetchingJob] = useState(true);

  // Fetch job details
  useEffect(() => {
    const fetchJobDetails = async () => {
      try {
        const response = await axios.get(
          `http://localhost:5000/api/v1/job/get/${jobId}`,
          { withCredentials: true }
        );
        setJobDetails(response.data.job);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to fetch job details.");
      } finally {
        setFetchingJob(false);
      }
    };

    fetchJobDetails();
  }, [jobId]);

  // Handle input change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // Handle file change
  const handleFileChange = (e) => {
    setResume(e.target.files[0]);
  };

  // Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!resume) {
      setError("Please upload your resume.");
      return;
    }

    try {
      setLoading(true);

      const data = new FormData();
      data.append("name", formData.name);
      data.append("email", formData.email);
      data.append("phone", formData.phone);
      data.append("address", formData.address);
      data.append("coverLetter", formData.coverLetter);
      data.append("resume", resume);

      const response = await axios.post(
        `http://localhost:5000/api/v1/application/apply/${jobId}`,
        data,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
          withCredentials: true, // IMPORTANT for auth cookie
        }
      );

      setSuccess(response.data.message);
      setLoading(false);

      // Redirect after 2 seconds
      setTimeout(() => {
        navigate("/dashboard/my-applications");
      }, 2000);
    } catch (err) {
      setLoading(false);
      setError(err.response?.data?.message || "Something went wrong.");
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      {/* Header */}
      <h1 className="text-2xl font-bold text-center mb-6">Apply for This Job</h1>

      {/* Error or Success Alerts */}
      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
      {success && (
        <Alert variant="success" className="mb-6">
          <AlertTitle>Success</AlertTitle>
          <AlertDescription>{success}</AlertDescription>
        </Alert>
      )}

      {/* Job Details Section */}
      {fetchingJob ? (
        <div className="flex justify-center items-center h-32">
          <Loader2 className="animate-spin h-6 w-6 text-gray-500" />
        </div>
      ) : jobDetails ? (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6 mb-8">
          {/* Title */}
          <h2 className="text-lg font-bold text-gray-900 mb-2">{jobDetails.title}</h2>

          {/* Company */}
          <p className="text-sm text-gray-700 mb-2">{jobDetails.companyName}</p>

          {/* Location */}
          <p className="text-sm text-indigo-600 flex items-center gap-1 mb-2">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4 opacity-70"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
            {Array.isArray(jobDetails.location)
              ? jobDetails.location.filter(Boolean).join(", ")
              : typeof jobDetails.location === "string"
              ? jobDetails.location
                  .split(",")
                  .map((l) => l.trim())
                  .filter(Boolean)
                  .join(", ")
              : "Location not specified"}
          </p>

          {/* Salary */}
          {jobDetails.salary?.trim() && (
            <p className="text-sm text-gray-700 mb-2">
              💰 <span className="font-semibold text-gray-800">Salary:</span>{" "}
              {jobDetails.salary}
            </p>
          )}

          {/* Skills */}
          {jobDetails.requiredSkill && (
            <div className="flex flex-wrap gap-1 mb-3">
              <p className="text-sm font-medium text-gray-800 mb-1">Skills Required:</p>
              {(() => {
                let skillArray = [];
                const skill = jobDetails.requiredSkill;
                if (typeof skill === "string") {
                  skillArray = skill
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean);
                } else if (Array.isArray(skill)) {
                  skillArray = skill.map(String).filter(Boolean);
                } else if (skill && typeof skill.toString === "function") {
                  skillArray = [skill.toString().trim()];
                }
                return (
                  <>
                    {skillArray.slice(0, 4).map((s, i) => (
                      <span
                        key={i}
                        className="text-xs bg-indigo-50 text-indigo-700 px-2 py-1 rounded-full border border-indigo-100"
                      >
                        {s}
                      </span>
                    ))}
                    {skillArray.length > 4 && (
                      <span className="text-xs text-gray-500">+{skillArray.length - 4}</span>
                    )}
                  </>
                );
              })()}
            </div>
          )}

          {/* Job Description */}
          {jobDetails.description && (
            <div className="mb-3">
              <p className="text-sm font-medium text-gray-800 mb-1">Job Description:</p>
              <p className="text-sm text-gray-700 line-clamp-4">{jobDetails.description}</p>
            </div>
          )}
        </div>
      ) : (
        <div className="text-center text-gray-500">
          Job details could not be loaded.
        </div>
      )}

      {/* Application Form */}
      <form onSubmit={handleSubmit} encType="multipart/form-data" className="space-y-4">
        {/* Name Field */}
        <div>
          <Label htmlFor="name" className="block mb-2">
            Full Name
          </Label>
          <Input
            id="name"
            name="name"
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email Field */}
        <div>
          <Label htmlFor="email" className="block mb-2">
            Email Address
          </Label>
          <Input
            id="email"
            type="email"
            name="email"
            placeholder="Enter your email address"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Phone Field */}
        <div>
          <Label htmlFor="phone" className="block mb-2">
            Phone Number
          </Label>
          <Input
            id="phone"
            type="text"
            name="phone"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        {/* Address Field */}
        <div>
          <Label htmlFor="address" className="block mb-2">
            Address
          </Label>
          <Input
            id="address"
            type="text"
            name="address"
            placeholder="Enter your address"
            value={formData.address}
            onChange={handleChange}
            required
          />
        </div>

        {/* Cover Letter Field */}
        <div>
          <Label htmlFor="coverLetter" className="block mb-2">
            Cover Letter
          </Label>
          <Textarea
            id="coverLetter"
            name="coverLetter"
            placeholder="Write your cover letter here..."
            value={formData.coverLetter}
            onChange={handleChange}
            rows={5}
            required
          />
        </div>

        {/* Resume Upload Field */}
        <div>
          <Label htmlFor="resume" className="block mb-2">
            Upload Resume
          </Label>
          <Input
            id="resume"
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            required
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="w-full"
          disabled={loading}
        >
          {loading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Submitting...
            </>
          ) : (
            "Submit Application"
          )}
        </Button>
      </form>
    </div>
  );
};

export default PostApplication;