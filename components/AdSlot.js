
export default function AdSlot({size='300x250'}){
  // Placeholder ad slot. Replace with Google AdSense code or your ad image.
  return (
    <div className="p-4 border rounded text-center bg-gray-50">
      <div className="text-xs text-gray-500">Ad slot - {size}</div>
      <div className="mt-2 p-6 bg-white rounded">Advertise here</div>
    </div>
  )
}
