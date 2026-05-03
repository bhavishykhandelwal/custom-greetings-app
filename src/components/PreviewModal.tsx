type Props = {
  image: string | null;
  onClose: () => void;
};

export default function PreviewModal({ image, onClose }: Props) {
  if (!image) return null;

  const handleDownload = () => {
    const link = document.createElement("a");
    link.href = image;
    link.download = "greeting.png";
    link.click();
  };

  const handleShare = async () => {
    try {
      const blob = await fetch(image).then((r) => r.blob());
      const file = new File([blob], "greeting.png", { type: "image/png" });

      if (navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: "Greeting",
        });
      } else {
        window.open(image, "_blank");
      }
    } catch {
      alert("Sharing failed");
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex justify-center items-center z-50">
      <div className="bg-white p-4 rounded-xl w-[90%] max-w-md">

        <img src={image} alt="preview" className="w-full rounded mb-4" />

        <div className="flex gap-3">
          <button
            onClick={handleDownload}
            className="flex-1 bg-green-500 text-white py-2 rounded"
          >
            Download
          </button>

          <button
            onClick={handleShare}
            className="flex-1 bg-blue-500 text-white py-2 rounded"
          >
            Share
          </button>
        </div>

        <button
          onClick={onClose}
          className="mt-3 w-full border py-2 rounded"
        >
          Close
        </button>

      </div>
    </div>
  );
}