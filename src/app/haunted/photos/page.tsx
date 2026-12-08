import { prisma } from "@/lib/db";
import { PhotoForm } from "./photo-form";
import { DeletePhotoButton } from "./delete-photo-button";

export default async function AdminPhotosPage() {
  const photos = await prisma.photoAlbum.findMany({
    orderBy: { sortOrder: "asc" },
  });

  return (
    <div className="max-w-4xl">
      <div className="mb-8 pb-4 border-b border-border">
        <h1 className="text-3xl font-heading font-bold mb-1">Photo Album</h1>
        <p className="text-muted-foreground text-sm">Manage your personal photo collection.</p>
      </div>

      <div className="border-2 border-primary p-6 bg-card mb-8">
        <h2 className="text-lg font-heading font-bold mb-4">+ Add Photo</h2>
        <PhotoForm />
      </div>

      <h2 className="text-lg font-heading font-bold mb-3">Photos ({photos.length})</h2>
      <div className="grid gap-4 md:grid-cols-2">
        {photos.map((photo) => (
          <div key={photo.id} className="border border-border p-4 bg-card">
            <img src={photo.imageUrl} alt={photo.title} className="w-full h-48 object-cover mb-3 border border-border" />
            <h3 className="font-heading font-bold">{photo.title}</h3>
            {photo.caption && <p className="text-xs text-muted-foreground">{photo.caption}</p>}
            <DeletePhotoButton id={photo.id} />
          </div>
        ))}
      </div>
    </div>
  );
}
