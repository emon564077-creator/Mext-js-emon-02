"use client";

import { useState } from "react";

function Ffff() {
  const generateStudents = () => {
    return Array.from({ length: 500 }, (_, i) => ({
      id: i + 1,
      name: `Student ${i + 1}`,
      class: "10",
      roll: `${100000 + i}`,
      generation: "Gen Z",
      skills: ["React", "Next.js"],
      img: `https://i.pravatar.cc/150?img=${i + 1}`,
    }));
  };

  const [students, setStudents] = useState(generateStudents());

  const addStudent = () => {
    const newStudent = {
      id: students.length + 1,
      name: "New Student",
      class: "10",
      roll: `${200000 + students.length}`,
      generation: "Gen Z",
      skills: ["HTML", "CSS"],
      img: `https://i.pravatar.cc/150?img=${students.length + 10}`,
    };

    setStudents([...students, newStudent]);
  };

  return (
    <div className="p-5">

      <div className="text-center mb-5">
        <input type="text" placeholder="Student Name" onChange={(e) => addStudent(e.target.value)} />
      </div>

      <div className="flex flex-wrap gap-5 justify-center">
        {students.map((student) => (
          <div key={student.id} className="card w-80 bg-base-100 shadow-lg">
            <figure>
              <img src={student.img} alt={student.name} />
            </figure>

            <div className="card-body">
              <h2 className="card-title">{student.name}</h2>

              <p>Class: {student.class}</p>
              <p>Roll: {student.roll}</p>

              <div className="flex gap-1 flex-wrap">
                {student.skills.map((skill, i) => (
                  <span key={i} className="badge badge-primary text-white">
                    {skill}
                  </span>
                ))}
              </div>

              <button className="btn btn-sm btn-outline mt-3">
                View
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Ffff;