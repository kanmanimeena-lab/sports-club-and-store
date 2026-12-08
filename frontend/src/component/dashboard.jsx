import {PersonRunning,GraduationCap,Medal,Clock} from "lucide-react"
import EnrolmentChart from "./enrolmentchart";
import Records from "./records"



const Dashboard = () =>
{


  return (
  <>
    <div className="max-w-[1600px] mx-auto px-5 py-5">

      <h1 className="tracking-widest text-2xl font-bold">
        Academy Dashboard
      </h1>

      <p className="text-gray-300">
        Welcome back! Here's your academy overview.
      </p>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-10">

        <div className="flex items-center gap-3 bg-[#24104A] rounded-xl p-5 border border-[#35245C]">
          <PersonRunning size={30}/>
          <div>
            <h1 className="tracking-wider text-xl">Total Athletes</h1>
            <div className="flex justify-between gap-5 items-center">
              <p>128</p>
              <p className="text-[#A78BFA]">+14%</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#24104A] rounded-xl p-5 border border-[#35245C]">
          <GraduationCap size={30}/>
          <div>
            <h1 className="tracking-wider text-xl">Enrolled</h1>
            <div className="flex justify-between gap-5 items-center">
              <p>78</p>
              <p className="text-[#60A5FA]">+14%</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#24104A] rounded-xl p-5 border border-[#35245C]">
          <Medal size={30}/>
          <div>
            <h1 className="tracking-wider text-xl">Completed</h1>
            <div className="flex justify-between gap-5 items-center">
              <p>36</p>
              <p className="text-[#4ADE80]">+14%</p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 bg-[#24104A] rounded-xl p-5 border border-[#35245C]">
          <Clock size={30}/>
          <div>
            <h1 className="tracking-wider text-xl">Pending</h1>
            <div className="flex justify-between gap-5 items-center">
              <p>14</p>
              <p className="text-[#FF7A1A]">+14%</p>
            </div>
          </div>
        </div>

      </div>

      {/* Enrolment Overview */}
      <div className="mt-8">
        <EnrolmentChart />
      </div>
<div>
  <Records />
  </div>

    </div>
  </>
)
}

export default Dashboard