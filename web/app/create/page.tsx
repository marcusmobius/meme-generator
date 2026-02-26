import MemeGenerator from "../components/MemeGenerator";

export default function CreatePage() {
  return (
    <div className="min-h-screen font-sans">
      <MemeGenerator showSaveToGallery />
    </div>
  );
}
