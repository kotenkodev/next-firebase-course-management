"use client";

import { AuthGuard } from "@/components/AuthGuard";
import {
  onReadCollection,
  onReadCollectionGroup,
  onReadDoc,
  uploadData,
} from "../../actions/courses";

export default function AdminPage() {
  return (
    <AuthGuard adminOnly>
      <main className="min-h-screen p-24 flex flex-col items-center justify-center gap-6 bg-gray-50">
        <h1 className="text-3xl font-bold mb-4 text-gray-800">
          Firestore Course Manager
        </h1>

        <div className="flex flex-wrap justify-center gap-4 max-w-2xl">
          <button
            className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md transition-colors"
            onClick={uploadData}
          >
            Upload Data
          </button>

          <button
            className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg shadow-md transition-colors"
            onClick={onReadDoc}
          >
            Read Single Doc
          </button>

          <button
            className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-medium rounded-lg shadow-md transition-colors"
            onClick={onReadCollection}
          >
            Read Collection
          </button>

          <button
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-lg shadow-md transition-colors"
            onClick={onReadCollectionGroup}
          >
            Read Collection Group
          </button>
        </div>

        <p className="mt-8 text-sm text-gray-500">
          Open the browser console to see the output of the read operations.
        </p>
      </main>
    </AuthGuard>
  );
}
