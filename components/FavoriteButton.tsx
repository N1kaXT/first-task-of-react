"use client"
type Props = {
    active: boolean;
    onToggle: () => void;
    size?: "sm" |"lg";
}

export default function FavoriteButton({ active, onToggle, size = "sm" }: Props) {
  return (
    <div>FavoriteButton</div>
  )
}

export default FavoriteButton