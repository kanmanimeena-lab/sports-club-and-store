
import soccer from "../assets/soccer.jpg";
import bad from "../assets/bad.jpg";
import ba from "../assets/ba.jpg";
import tennis from "../assets/tennis.jpg";
import {Pencil, Trash} from "lucide-react"


const Program = () => {
  return (
    <>
      {/* Programs Header */}

      <div className="flex flex-row justify-between items-center mx-5 mt-5">
        <h1 className="text-2xl tracking-widest">
          Programs
        </h1>

        <button
          type="button"
          className="bg-[#FF7A1A] text-white px-5 py-2 rounded-lg hover:bg-[#E9680D]"
        >
          + Add Program
        </button>
      </div>

      <p className="text-[#C4B5FD] mx-5 mt-2">
        Manage academy training programmes
      </p>

      {/* Summary Cards */}

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mx-5 mt-10">

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C] text-center">
          <p>Total Programs</p>
          <p className="text-2xl text-[#60A5FA] mt-2">08</p>
        </div>

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C] text-center">
          <p>Active</p>
          <p className="text-2xl text-[#4ADE80] mt-2">06</p>
        </div>

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C] text-center">
          <p>Inactive</p>
          <p className="text-2xl text-[#FF7A1A] mt-2">02</p>
        </div>

      </div>

      {/* Available Programs */}

      <h1 className="text-2xl tracking-widest mx-5 mt-10">
        Available Programs
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mt-5 mx-5">

        {/* Soccer */}

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C]">

          <img
            src={soccer}
            alt="Soccer"
            className="w-full h-48 object-contain rounded-lg"
          />

          <div className="flex flex-col mt-4">
            <p className="text-xl font-bold">Soccer</p>

            <p className="text-[#C4B5FD] text-sm mt-2">
              Develops teamwork, fitness and ball-control skills.
            </p>
          </div>

          <div className="flex justify-between items-center mt-5">
            <span className="text-sm text-[#C4B5FD]">
              Team Sport
            </span>

            <span className="bg-[#14532D] text-[#4ADE80] px-3 py-1 rounded-full text-sm">
              Active
            </span>
                <Pencil size = {20} color = "#60A5FA"/>
            <Trash size = {20} color= "#FF7A1A" />
          </div>

        </div>

        {/* Badminton */}

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C]">

          <img
            src={bad}
            alt="Badminton"
            className="w-full h-48 object-contain rounded-lg"
          />

          <div className="flex flex-col mt-4">
            <p className="text-xl font-bold">Badminton</p>

            <p className="text-[#C4B5FD] text-sm mt-2">
              Improves agility, coordination and racket skills.
            </p>
          </div>

          <div className="flex justify-between items-center mt-5">
            <span className="text-sm text-[#C4B5FD]">
              Racket Sport
            </span>

            <span className="bg-[#14532D] text-[#4ADE80] px-3 py-1 rounded-full text-sm">
              Active
            </span>
                <Pencil size = {20} color = "#60A5FA"/>
            <Trash size = {20} color= "#FF7A1A" />
          </div>

        </div>

        {/* Basketball */}

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C]">

          <img
            src={ba}
            alt="Basketball"
            className="w-full h-48 object-contain rounded-lg"
          />

          <div className="flex flex-col mt-4">
            <p className="text-xl font-bold">Basketball</p>

            <p className="text-[#C4B5FD] text-sm mt-2">
              Builds teamwork, coordination and shooting skills.
            </p>
          </div>

          <div className="flex justify-between items-center mt-5">
            <span className="text-sm text-[#C4B5FD]">
              Team Sport
            </span>

            <span className="bg-[#14532D] text-[#4ADE80] px-3 py-1 rounded-full text-sm">
              Active
            </span>
                <Pencil size = {20} color = "#60A5FA"/>
            <Trash size = {20} color= "#FF7A1A" />
          </div>

        </div>

        {/* Tennis */}

        <div className="bg-[#24104A] rounded-xl p-5 border border-[#35245C]">

          <img
            src={tennis}
            alt="Tennis"
            className="w-full h-48 object-contain rounded-lg"
          />

          <div className="flex flex-col mt-4">
            <p className="text-xl font-bold">Tennis</p>

            <p className="text-[#C4B5FD] text-sm mt-2">
              Develops footwork, concentration and racket skills.
            </p>
          </div>

          <div className="flex justify-between items-center mt-5">
            <span className="text-sm text-[#C4B5FD]">
              Racket Sport
            </span>

            <span className="bg-[#14532D] text-[#4ADE80] px-3 py-1 rounded-full text-sm">
              Active
            </span>
            <Pencil size = {20} color = "#60A5FA"/>
            <Trash size = {20} color= "#FF7A1A" />
          </div>

        </div>

      </div>

      {/*----New Program-------*/}

      <div className="bg-[#24104A] rounded-xl border border-[#35245C] p-5 mx-5 mt-10">

  <h2 className="text-2xl tracking-widest mb-6">
    Add New Program
  </h2>

  <form className="max-w-3xl mx-auto">

    {/* Program Name and Sport */}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

      <div>
        <label className="block text-white mb-2 font-semibold">
          Program Name
        </label>

        <input
          type="text"
          placeholder="e.g. Junior Soccer"
          className="w-full bg-[#35245C] text-white placeholder:text-[#C4B5FD] p-3 rounded-lg border border-[#49336B] outline-none focus:border-[#A78BFA]"
        />
      </div>

      <div>
        <label className="block text-white mb-2 font-semibold">
          Select Sport
        </label>

        <select
          defaultValue=""
          className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B] outline-none focus:border-[#A78BFA]"
        >
          <option value="" disabled>Select sport</option>
          <option>Soccer</option>
          <option>Tennis</option>
          <option>Badminton</option>
          <option>Basketball</option>
        </select>
      </div>

    </div>

    {/* Description */}

    <div className="mt-5">
      <label className="block text-white mb-2 font-semibold">
        Description
      </label>

      <textarea
        rows="4"
        placeholder="Enter program description..."
        className="w-full bg-[#35245C] text-white placeholder:text-[#C4B5FD] p-3 rounded-lg border border-[#49336B] outline-none focus:border-[#A78BFA]"
      />
    </div>

    {/* Age Group and Duration */}

    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-5">

      <div>
        <label className="block text-white mb-2 font-semibold">
          Age Group
        </label>

        <select
          defaultValue=""
          className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B]"
        >
          <option value="" disabled>Select age group</option>
          <option>Under 12</option>
          <option>12 - 16</option>
          <option>17 - 21</option>
          <option>Adults</option>
          <option>All Ages</option>
        </select>
      </div>

      <div>
        <label className="block text-white mb-2 font-semibold">
          Duration
        </label>

        <select
          defaultValue=""
          className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B]"
        >
          <option value="" disabled>Select duration</option>
          <option>1 Month</option>
          <option>3 Months</option>
          <option>6 Months</option>
          <option>12 Months</option>
        </select>
      </div>

    </div>

    {/* Status */}

    <div className="mt-5">
      <label className="block text-white mb-2 font-semibold">
        Program Status
      </label>

      <select
        defaultValue="Active"
        className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B]"
      >
        <option>Active</option>
        <option>Inactive</option>
      </select>
    </div>

    {/* Buttons */}

    <div className="flex justify-end gap-3 mt-8">

      <button
        type="reset"
        className="border border-[#A78BFA] text-white px-5 py-2 rounded-lg hover:bg-[#35245C]"
      >
        Clear
      </button>

      <button
        type="submit"
        className="bg-[#FF7A1A] text-white px-5 py-2 rounded-lg hover:bg-[#E9680D]"
      >
        + Add Program
      </button>

    </div>

  </form>
</div>
    </>
  );
};

export default Program;
