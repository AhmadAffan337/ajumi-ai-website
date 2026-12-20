import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The optional local embedding model uses native ONNX bindings; load it from node_modules instead of bundling.
  serverExternalPackages: ["@huggingface/transformers", "onnxruntime-node"],
  outputFileTracingIncludes: {
    "/api/chat": ["./data/chat-index.json"],
  },
  // Vercel uses hosted embeddings, so keep the local model's large files out of the deployed function.
  outputFileTracingExcludes: {
    "/api/chat": [
      "./node_modules/@huggingface/**",
      "./node_modules/onnxruntime-*/**",
      "./node_modules/@img/**",
      "./node_modules/sharp/**",
      "./.cache/**",
    ],
  },
};

export default nextConfig;
