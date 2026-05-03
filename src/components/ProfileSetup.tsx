import { useState, ChangeEvent } from "react";
import { useUserStore } from "../store/userStore";

type Props = {
  onDone: () => void;
};

export default function ProfileSetup({ onDone }: Props) {
  const { setUser } = useUserStore();

  const [name, setName] = useState("");
  const [image, setImage] = useState<string>("");

  const handleUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const url = URL.createObjectURL(file);
    setImage(url);
  };

  const handleSubmit = () => {
    if (!name || !image) {
      alert("Please enter name and upload image");
      return;
    }

    setUser(name, image);
    onDone();
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-80 space-y-4">
        <h2 className="text-lg font-semibold text-center">
          Setup Your Profile
        </h2>

        <input
          type="text"
          placeholder="Enter your name"
          className="w-full border p-2 rounded"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
        />

        {image && (
          <img
            src={image}
            alt="preview"
            className="w-16 h-16 rounded-full mx-auto"
          />
        )}

        <button
          onClick={handleSubmit}
          className="w-full bg-black text-white py-2 rounded"
        >
          Continue
        </button>
      </div>
    </div>
  );
}