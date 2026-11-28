import useState from "react";

export default function ChangeImage() {
  const [image, setImage] = useState(() => {
    if (typeof window === "undefined") return false;

    return window.matchMedia(query).matches;
  });

  return (
    <div>
      <h1>Change Image</h1>
    </div>
  );
}
