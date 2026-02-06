import { useNavigate } from 'react-router'
import ChefCard from './ChefCard'

const Chef = ({ chefCardData }) => {
  const navigate = useNavigate()

  let dummy = () => [
    {
      ChefName: "Sanjeev Kapoor",
      ChefSpeacility: "Indian cuisine",
      Experience:
        "Hosted major shows like MasterChef India Seasons 3 and 4 and served as the chief judge for Sanjeev Kapoor ke Kitchen Khiladi",
      Ratings: "High rating",
      ChefImageURL:
        "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/..." // shortened
    }
  ]

  let du = dummy()

  return (
    <div>
      <div>
        {/* Button click hone par ChefForm page par le jao */}
        <button
          onClick={() => navigate("/ChefForm")}
          className="bg-green-400 text-white m-5 px-4 py-2 font-bold rounded"
        >
          Add Chef
        </button>
      </div>

      {/* Chef cards ya message */}
      <div className="m-5 flex flex-wrap gap-5 items-center justify-center">
        {chefCardData && chefCardData.length > 0 ? (
          chefCardData.map((chef, i) => <ChefCard key={i} chef={chef} />)
        ) : (
          <p className="text-gray-500 text-lg font-semibold">
            No Chef Data Available
          </p>
        )}
      </div>
    </div>
  )
}

export default Chef
