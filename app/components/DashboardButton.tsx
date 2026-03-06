import Link from 'next/link'

function DashboardButton() {
  return (
    <div className="absolute top-4 left-4 z-100">
          <Link href="/dashboard">
            <button className=" bg-[#232329] cursor-pointer  text-white rounded-lg px-4 py-2 text-sm hover:bg-[#36363f] transition-colors duration-100">
              Dashboard
            </button>
          </Link>
        </div>
  )
}

export default DashboardButton