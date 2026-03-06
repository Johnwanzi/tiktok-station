interface ProductGalleryProps {
  productName: string;
  selectedImage?: string;
}

export function ProductGallery({ productName }: ProductGalleryProps) {
  return (
    <div className="space-y-4">
      <div className="aspect-square bg-gray-100 rounded-2xl flex items-center justify-center">
        <span className="text-gray-400 text-lg">{productName}</span>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {['Front View', 'Side View', 'In Use'].map((label) => (
          <div key={label} className="aspect-square bg-gray-100 rounded-lg flex items-center justify-center">
            <span className="text-gray-400 text-xs">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
