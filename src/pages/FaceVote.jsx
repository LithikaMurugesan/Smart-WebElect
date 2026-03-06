import React from "react";
import { useEffect, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
//import * as faceapi from "face-api.js";
import * as faceapi from "@vladmandic/face-api";

import axios from "axios";

function FaceVote() {
  const location = useLocation();
  const navigate = useNavigate();
  const user = location.state; //  receive register data

  const videoRef = useRef();
  const [modelsLoaded, setModelsLoaded] = useState(false);
  const [faceDetected, setFaceDetected] = useState(false);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
const MODEL_URL = "/models";
  //  Redirect if user comes directly without register
  useEffect(() => {
    if (!user) {
      navigate("/register");
    }
  }, [user, navigate]);

  // Load Models + Start Camera
  useEffect(() => {
    const loadModels = async () => {
      try {
        // await faceapi.nets.tinyFaceDetector.loadFromUri("/models");
        // await faceapi.nets.faceLandmark68Net.loadFromUri("/models");
        // await faceapi.nets.faceRecognitionNet.loadFromUri("/models");

await faceapi.nets.tinyFaceDetector.loadFromUri(
  "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model"
);

await faceapi.nets.faceLandmark68Net.loadFromUri(
  "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model"
);

await faceapi.nets.faceRecognitionNet.loadFromUri(
  "https://cdn.jsdelivr.net/npm/@vladmandic/face-api/model"
);


        setModelsLoaded(true);

        const stream = await navigator.mediaDevices.getUserMedia({ video: true });
        videoRef.current.srcObject = stream;
      } 
    //   catch (error) {
    //     setMessage("Camera permission denied or models not found.");
    //   }
    catch (error) {
  console.error("REAL ERROR:", error);
  setMessage(error.message);
}
    };

    loadModels();
  }, []);

  // Detect Face Continuously
  useEffect(() => {
    if (!modelsLoaded) return;

    const interval = setInterval(async () => {
      if (!videoRef.current) return;

      const detection = await faceapi.detectSingleFace(
        videoRef.current,
        new faceapi.TinyFaceDetectorOptions()
      );

      setFaceDetected(!!detection);
    }, 1500);

    return () => clearInterval(interval);
  }, [modelsLoaded]);

  const vote = async () => {
    if (!user) return;

    setLoading(true);
    setMessage("");

    const detection = await faceapi
      .detectSingleFace(videoRef.current, new faceapi.TinyFaceDetectorOptions())
      .withFaceLandmarks()
      .withFaceDescriptor();

    if (!detection) {
      setMessage("Face not detected. Please align your face properly.");
      setLoading(false);
      return;
    }

    try {
      const descriptor = Array.from(detection.descriptor);

      const res = await axios.post("http://localhost:5000/api/vote", {
        ...user,
        descriptor,
      });

      setMessage(res.data.message || "Vote Submitted Successfully ");

      //  Stop Camera after voting
      const stream = videoRef.current.srcObject;
      stream.getTracks().forEach(track => track.stop());

    } catch (error) {
      setMessage("Voting failed. Please try again.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-50 via-orange-100 to-amber-200 p-4">

      <div className="w-full max-w-md bg-white/90 backdrop-blur-md rounded-2xl shadow-xl p-8 text-center transition-all duration-500">

        <div className="text-4xl mb-3"></div>

        <h2 className="text-2xl font-bold text-gray-800">
          Smart WebElect
        </h2>
        <p className="text-sm text-gray-600 mb-6">
          Secure Face Verification
        </p>

        <div className="relative">
          <video
            ref={videoRef}
            autoPlay
            muted
            className="w-full rounded-2xl shadow-md border border-gray-200"
          />

          {!modelsLoaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-2xl">
              <p className="text-sm text-gray-600">Loading Face Models...</p>
            </div>
          )}
        </div>

        <div className="mt-4 text-sm">
          {faceDetected ? (
            <p className="text-green-600 font-medium">
              Face Detected 
            </p>
          ) : (
            <p className="text-red-600 font-medium">
              No Face Detected 
            </p>
          )}
        </div>

        {message && (
          <p className="mt-2 text-sm text-gray-700">{message}</p>
        )}

        <button
          onClick={vote}
          disabled={!faceDetected || loading}
          className={`w-full mt-5 py-3 rounded-full font-semibold text-white transition-all duration-300
          ${
            faceDetected
              ? "bg-gradient-to-r from-orange-400 to-amber-500 hover:scale-105 hover:shadow-lg"
              : "bg-gray-300 cursor-not-allowed"
          }`}
        >
          {loading ? "Processing..." : "Capture & Vote"}
        </button>

        <p className="text-xs text-gray-500 mt-6">
          Powered by Government Secure Voting Initiative
        </p>
      </div>
    </div>
  );
}

export default FaceVote;
