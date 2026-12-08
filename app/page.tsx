import LoginButton from "@/components/LoginButton";

export default function Home() {
  return (
    <div className="flex flex-col py-2 mx-auto">
      <div className="flex flex-col px-2 py-2">
        <h1 className="text-4xl font-bold p-4">Cesarstwo Rzymskie</h1>
        <h2 className="text-2xl">Bezpieczny serwer na modach. Od graczy dla graczy.</h2>
      </div>
      <div className="flex flex-col px-2 py-2 items-center">
        <LoginButton/>
      </div>
    </div>
  );
}
