export const generateImage = async (
  template: string,
  profile: string,
  name: string
): Promise<string> => {
  return new Promise((resolve) => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d")!;

    const bg = new Image();
    const avatar = new Image();

    bg.crossOrigin = "anonymous";
    avatar.crossOrigin = "anonymous";

    bg.src = template;
    avatar.src = profile;

    bg.onload = () => {
      canvas.width = bg.width;
      canvas.height = bg.height;

      // Background
      ctx.drawImage(bg, 0, 0);

      avatar.onload = () => {
        // Draw avatar circle
        const size = 100;
        const x = 30;
        const y = 30;

        ctx.save();
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, size / 2, 0, Math.PI * 2);
        ctx.clip();
        ctx.drawImage(avatar, x, y, size, size);
        ctx.restore();

        // Draw name
        ctx.font = "bold 40px Arial";
        ctx.fillStyle = "white";
        ctx.fillText(name, 30, canvas.height - 40);

        resolve(canvas.toDataURL("image/png"));
      };
    };
  });
};