import { useState } from "react";
import { useUserStore } from "../store/userStore";
import { generateImage } from "../lib/canvas";
import PreviewModal from "./PreviewModal";
import PremiumModal from "./PremiumModal";

type Props = {
  image: string;
  isPremium: boolean;
};

export default function TemplateCard({ image, isPremium }: Props) {
  const { name, profile } = useUserStore();

  const [preview, setPreview] = useState<string | null>(null);
  const [showPremium, setShowPremium] = useState(false);

  const handleClick = async () => {
    if (isPremium) {
      setShowPremium(true);
      return;
    }

    const final = await generateImage(image, profile, name);
    setPreview(final);
  };

  return (
    <>
      <div
        onClick={handleClick}
        className="relative rounded-xl overflow-hidden shadow-lg cursor-pointer"
      >
        <img src={image} alt="Template" className="w-full h-60 object-cover" />

        {isPremium && (
          <div className="absolute top-2 right-2 bg-yellow-400 px-2 py-1 text-xs rounded">
            Premium
          </div>
        )}

        <img
          src={profile}
          alt="Profile"
          className="absolute top-3 left-3 w-10 h-10 rounded-full border-2 border-white"
        />

        <div className="absolute bottom-3 left-3 bg-black/50 text-white px-2 py-1 rounded">
          {name}
        </div>
      </div>

      <PreviewModal image={preview} onClose={() => setPreview(null)} />
      <PremiumModal open={showPremium} onClose={() => setShowPremium(false)} />
    </>
  );
}