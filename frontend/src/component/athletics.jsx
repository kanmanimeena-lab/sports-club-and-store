
import { useContext, useState, useEffect } from "react";
import { AthleteContext } from "./athleticscontext";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";

const AthleticsRegistration = () => {

  const routerLocation = useLocation();
  const navigate = useNavigate();

  const athlete = routerLocation.state?.athlete;

  const { setathletes } = useContext(AthleteContext);

  const [update, setupdate] = useState(null);

  const [fullname, setname] = useState("");
  const [age, setage] = useState("");
  const [sports, setsport] = useState("");
  const [joinDate, setdate] = useState("");
  const [status, setstatus] = useState("");

  // LOAD SELECTED ATHLETE FOR EDITING
  useEffect(() => {
    if (athlete) {
      setupdate(athlete._id);
      setname(athlete.fullname);
      setage(athlete.age);
      setsport(athlete.sports);
      setdate(athlete.joinDate);
      setstatus(athlete.status);
    }
  }, [athlete]);

  // INPUT HANDLERS
  const funname = (event) => {
    setname(event.target.value);
  };

  const funage = (event) => {
    setage(event.target.value);
  };

  const funsport = (event) => {
    setsport(event.target.value);
  };

  const fundate = (event) => {
    setdate(event.target.value);
  };

  const funstatus = (event) => {
    setstatus(event.target.value);
  };

  // CLEAR FORM
  const clearhandling = () => {
    setname("");
    setage("");
    setsport("");
    setdate("");
    setstatus("");
    setupdate(null);
  };

  // ADD ATHLETE
  const addhandling = () => {

    if (!fullname || !age || !sports || !joinDate || !status) {
      alert("Please fill all fields");
      return;
    }

    const newstudent = {
      fullname,
      age,
      sports,
      joinDate,
      status
    };

   axios.post( "https://sports-club-and-store.onrender.com/addlist", newstudent)
      .then((response) => {

        console.log("Athlete added:", response.data);

        setathletes((previous) => [
          ...previous,
          response.data
        ]);

        clearhandling();

        alert("Athlete added successfully!");

      })
      .catch((error) => {
        console.log(
          "Add error:",
          error.response?.data || error.message
        );
      });
  };

  // UPDATE ATHLETE
  const updatehandling = () => {

    if (!update) {
      alert("Please select an athlete to update");
      return;
    }

    const updated = {
      id: update,
      fullname,
      age,
      sports,
      joinDate,
      status
    };

    axios.put("https://sports-club-and-store.onrender.com/updatelist", updated)
      .then((response) => {

        console.log("Athlete updated:", response.data);

        setathletes((previous) =>
          previous.map((item) =>
            item._id === update ? response.data : item
          )
        );

        clearhandling();

        alert("Athlete updated successfully!");

        navigate("/dashboard");

      })
      .catch((error) => {
        console.log(
          "Update error:",
          error.response?.data || error.message
        );
      });
  };

  return (
    <>
      {/* PAGE HEADING */}
      <div className="mt-5 mx-5">

        <h1 className="tracking-widest text-xl font-bold">
          Athletics Registration
        </h1>

        <p className="text-[#C4B5FD]">
          Register and manage your academy athletes
        </p>

      </div>

      {/* REGISTRATION FORM */}
      <div className="bg-[#24104A] m-5 p-5 md:p-8 rounded-xl border border-[#49336B]">

        <p className="font-semibold text-xl text-center mb-6">
          {update ? "Update Athlete" : "Add New Athlete"}
        </p>

        <form
          onSubmit={(event) => event.preventDefault()}
          className="w-full max-w-3xl mx-auto"
        >

          {/* FULL NAME */}
          <div className="mb-5">

            <label className="text-white block mb-2">
              Full Name
            </label>

            <input
              value={fullname}
              onChange={funname}
              type="text"
              placeholder="Enter full name"
              className="w-full bg-[#35245C] text-white placeholder:text-[#C4B5FD] p-3 rounded-lg border border-[#49336B] focus:outline-none focus:border-[#A78BFA]"
            />

          </div>

          {/* AGE AND SPORT */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

            <div>

              <label className="text-white block mb-2">
                Age
              </label>

              <input
                value={age}
                onChange={funage}
                type="number"
                placeholder="Enter age"
                className="w-full bg-[#35245C] text-white placeholder:text-[#C4B5FD] p-3 rounded-lg border border-[#49336B] focus:outline-none focus:border-[#A78BFA]"
              />

            </div>

            <div>

              <label className="text-white block mb-2">
                Sport
              </label>

              <select
                value={sports}
                onChange={funsport}
                className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B] focus:outline-none focus:border-[#A78BFA]"
              >

                <option value="" disabled>
                  Select sport
                </option>

                <option value="Soccer">Soccer</option>
                <option value="Tennis">Tennis</option>
                <option value="Basketball">Basketball</option>
                <option value="Badminton">Badminton</option>

              </select>

            </div>

          </div>

          {/* JOIN DATE AND STATUS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

            <div>

              <label className="text-white block mb-2">
                Join Date
              </label>

              <input
                value={joinDate}
                onChange={fundate}
                type="date"
                className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B] focus:outline-none focus:border-[#A78BFA]"
              />

            </div>

            <div>

              <label className="text-white block mb-2">
                Status
              </label>

              <select
                value={status}
                onChange={funstatus}
                className="w-full bg-[#35245C] text-white p-3 rounded-lg border border-[#49336B] focus:outline-none focus:border-[#A78BFA]"
              >

                <option value="" disabled>
                  Select status
                </option>

                <option value="Enrolled">Enrolled</option>
                <option value="Completed">Completed</option>
                <option value="Pending">Pending</option>

              </select>

            </div>

          </div>

          {/* BUTTONS */}
          <div className="flex justify-end gap-3 mt-8">

            {/* CLEAR */}
            <button
              type="button"
              onClick={clearhandling}
              className="border border-[#A78BFA] text-white px-5 py-2 rounded-lg hover:bg-[#35245C]"
            >
              Clear
            </button>

            {/* UPDATE */}
            {update && (
              <button
                type="button"
                onClick={updatehandling}
                className="bg-[#02a38e] text-white px-5 py-2 rounded-lg hover:bg-[#054c4e]"
              >
                Update
              </button>
            )}

            {/* ADD */}
            {!update && (
              <button
                type="button"
                onClick={addhandling}
                className="bg-[#FF7A1A] text-white px-5 py-2 rounded-lg hover:bg-[#E9680D]"
              >
                + Add Athlete
              </button>
            )}

          </div>

        </form>

      </div>
    </>
  );
};

export default AthleticsRegistration;
