
import { useContext, useState, useEffect } from "react";
import { Pencil, Trash, Search } from "lucide-react";
import { AthleteContext } from "./athleticscontext";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const Records = () => {
  const navigate = useNavigate();

  const { athletes, setathletes } = useContext(AthleteContext);

  const [search, setsearch] = useState("");
  const [selectedSport, setselectedSport] = useState("");
  const [selectedStatus, setselectedStatus] = useState("");

  // GET - FETCH ATHLETE DATA
  useEffect(() => {
   axios.get("https://sports-club-and-store.onrender.com/athletelist")
      .then((response) => {
        setathletes(response.data);
        console.log("Athlete data:", response.data);
      })
      .catch((error) => {
        console.log(
          "Error fetching data:",
          error.response?.data || error.message
        );
      });
  }, [setathletes]);

  // DELETE ATHLETE
  const deletehandling = (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this athlete?"
    );

    if (!confirmDelete) return;

   axios.delete(`https://sports-club-and-store.onrender.com/deletelist/${id}`)
      .then((response) => {
        setathletes((previousDisplay) =>
          previousDisplay.filter((item) => item._id !== id)
        );

        console.log("Athlete deleted:", response.data);
      })
      .catch((error) => {
        console.log(
          "Delete error:",
          error.response?.data || error.message
        );
      });
  };

  // SEARCH AND FILTER
  const filteredAthletes = athletes.filter((item) => {
    const searchMatch = String(item.fullname || "")
      .toLowerCase()
      .includes(search.toLowerCase());

    const sportMatch =
      selectedSport === "" || item.sports === selectedSport;

    const statusMatch =
      selectedStatus === "" || item.status === selectedStatus;

    return searchMatch && sportMatch && statusMatch;
  });

  return (
    <>
      <div className="bg-white mt-5 rounded-lg overflow-hidden">

        {/* HEADER */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-4">

          <h1 className="text-black tracking-wide text-xl font-semibold">
            Athlete Records
          </h1>

          {/* SEARCH */}
          <div className="relative">
            <input
              value={search}
              onChange={(event) => setsearch(event.target.value)}
              className="border border-gray-600 rounded-full pl-8 pr-3 py-2 text-black"
              placeholder="Search by name"
            />

            <Search
              size={15}
              color="black"
              className="absolute top-3 left-3"
            />
          </div>

          {/* SPORT FILTER */}
          <select
            value={selectedSport}
            onChange={(event) => setselectedSport(event.target.value)}
            className="border border-[#35245C] bg-[#24104A] text-white rounded-lg p-2"
          >
            <option value="">All Sports</option>
            <option value="Soccer">Soccer</option>
            <option value="Tennis">Tennis</option>
            <option value="Basketball">Basketball</option>
            <option value="Badminton">Badminton</option>
          </select>

          {/* STATUS FILTER */}
          <select
            value={selectedStatus}
            onChange={(event) => setselectedStatus(event.target.value)}
            className="border border-[#35245C] bg-[#24104A] text-white rounded-lg p-2"
          >
            <option value="">All Status</option>
            <option value="Enrolled">Enrolled</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
          </select>

          {/* ADD ATHLETE */}
          <button
            type="button"
            onClick={() => navigate("/athletics")}
            className="bg-[#FF7A1A] text-white rounded-lg p-2"
          >
            + Add Athlete
          </button>
        </div>

        {/* TABLE */}
        <div className="overflow-x-auto">

          <table className="w-full min-w-[750px] border-collapse table-fixed">

            <thead>
              <tr className="bg-[#24104A] text-white">

                <th className="w-[7%] py-4 text-center">#</th>
                <th className="w-[18%] py-4 text-center">Name</th>
                <th className="w-[10%] py-4 text-center">Age</th>
                <th className="w-[15%] py-4 text-center">Sport</th>
                <th className="w-[18%] py-4 text-center">Join Date</th>
                <th className="w-[15%] py-4 text-center">Status</th>
                <th className="w-[17%] py-4 text-center">Actions</th>

              </tr>
            </thead>

            <tbody className="bg-[#24104A] text-white">

              {filteredAthletes.length > 0 ? (

                filteredAthletes.map((item, index) => (

                  <tr
                    key={item._id}
                    className="border-b border-[#35245C]"
                  >

                    <td className="py-4 text-center">
                      {index + 1}
                    </td>

                    <td className="py-4 text-center">
                      {item.fullname}
                    </td>

                    <td className="py-4 text-center">
                      {item.age}
                    </td>

                    <td className="py-4 text-center">
                      {item.sports}
                    </td>

                    <td className="py-4 text-center">
                      {item.joinDate}
                    </td>

                    {/* STATUS COLOURS */}
                    <td className="py-4 text-center">

                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          item.status === "Pending"
                            ? "bg-orange-100 text-orange-600"
                            : item.status === "Completed"
                            ? "bg-green-100 text-green-600"
                            : "bg-blue-100 text-blue-600"
                        }`}
                      >
                        {item.status}
                      </span>

                    </td>

                    {/* ACTIONS */}
                    <td className="py-4">

                      <div className="flex items-center justify-center gap-4">

                        {/* EDIT */}
                        <button
                          type="button"
                          onClick={() =>
                            navigate("/athletics", {
                              state: { athlete: item }
                            })
                          }
                        >
                          <Pencil size={20} color="#A78BFA" />
                        </button>

                        {/* DELETE */}
                        <button
                          type="button"
                          onClick={() => deletehandling(item._id)}
                        >
                          <Trash size={20} color="#FF7A1A" />
                        </button>

                      </div>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>
                  <td colSpan="7" className="text-center py-8">
                    No athlete records found
                  </td>
                </tr>

              )}

            </tbody>

          </table>

        </div>

        {/* RECORD COUNT */}
        <div className="text-gray-700 text-sm p-4">
          Showing {filteredAthletes.length} of {athletes.length} athletes
        </div>

      </div>
    </>
  );
};

export default Records;
