import { useUserStore } from "../store/userStore";

export default function Navbar() {
  const { name, profile } = useUserStore();

  return (
    <div className="flex justify-between items-center p-4 bg-white shadow">
      <h1 className="font-bold text-lg">🎉 Greetings App</h1>

      <div className="flex items-center gap-2">
        <img
          src={profile}
          alt="profile"
          className="w-8 h-8 rounded-full"
        />
        <span>{name}</span>
      </div>
    </div>
  );
}