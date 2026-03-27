import { useState } from "react";

interface IntroScreenProps {
  onGetStarted: (name: string) => void;
}

export function IntroScreen({ onGetStarted }: IntroScreenProps) {
  const [name, setName] = useState("");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-8 bg-gradient-to-b from-purple-50 to-blue-50">
      <div className="text-center w-full max-w-sm">
        <div className="text-8xl mb-6">💸</div>

        <h1 className="text-4xl mb-3 text-gray-900">SplitSmart</h1>

        <p className="text-gray-500 mb-8 text-lg">
          Split expenses with friends, easily
        </p>

        {/* Name Input */}
        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full p-3 border rounded-lg mb-4"
        />

        {/* Button */}
        <button
          onClick={() => onGetStarted(name)}
          className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-4 rounded-full text-lg disabled:opacity-50"
          disabled={!name.trim()}
        >
          Get Started
        </button>
      </div>
    </div>
  );
}