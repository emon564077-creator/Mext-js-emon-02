
function Ffff() {
  const students = [
    {
      id: 1,
      name: "Emon",
      class: "10",
      roll: "123456",
      generation: "Gen Z",
      skills: ["React", "Next.js"],
      img: "https://i.pravatar.cc/150?img=1",
    },
    {
      id: 2,
      name: "Shehub",
      class: "10",
      roll: "234567",
      generation: "Gen Z",
      skills: ["UI/UX", "Figma"],
      img: "https://i.pravatar.cc/150?img=2",
    },
    {
      id: 3,
      name: "Mahfuj",
      class: "10",
      roll: "345678",
      generation: "Gen Z",
      skills: ["Node.js", "Express"],
      img: "https://i.pravatar.cc/150?img=3",
    },
    {
      id: 4,
      name: "Saif",
      class: "10",
      roll: "456789",
      generation: "Gen Z",
      skills: ["Full Stack", "MongoDB"],
      img: "https://i.pravatar.cc/150?img=4",
    },
  ];




  
  return (
    <div className="flex flex-wrap gap-5 justify-center p-5">
      {students.map((student) => (
        <div
          key={student.id}
          className="card bg-base-100 w-80 shadow-lg border"
        >
          <figure>
            <img
              src={student.img}
              alt={student.name}
              className="w-full h-52 object-cover"
            />
          </figure>

          <div className="card-body">
            <h2 className="card-title">{student.name}</h2>

            <p className="text-sm text-gray-600">
              {student.name} একজন Gen Z student, আধুনিক web development শিখছে।
            </p>

            <div className="flex flex-wrap gap-1 mt-2">
              {student.skills.map((skill, i) => (
                <span
                  key={i}
                  className="badge badge-primary text-white text-xs"
                >
                  {skill}
                </span>
              ))}
            </div>

            <div className="card-actions justify-end mt-3">
              <button className="btn btn-primary btn-sm">Visit</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Ffff;