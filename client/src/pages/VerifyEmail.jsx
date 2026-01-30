import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import apiClient from "../api/apiClient";
import toast from "react-hot-toast";

const VerifyEmail = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);

  const token = searchParams.get("token");

  useEffect(() => {
    const verifyEmail = async () => {
      if (!token) {
        toast.error("Invalid verification link");
        setLoading(false);
        return;
      }

      try {
        await apiClient.get(`/auth/verify-email?token=${token}`);
        toast.success("Email verified successfully");
        navigate("/login");
      } catch (error) {
        toast.error(
          error.response?.data?.message || "Email verification failed"
        );
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, [token, navigate]);

  if (loading) {
    return (
      <div className="h-screen flex justify-center items-center">
        <p className="text-lg">Verifying your email...</p>
      </div>
    );
  }

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="p-6 shadow rounded text-center">
        <h2 className="text-xl font-semibold mb-2">
          Email Verification
        </h2>
        <p className="text-gray-600">
          You can now login to your account.
        </p>
      </div>
    </div>
  );
};

export default VerifyEmail;
