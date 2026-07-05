export default function ResumeHistory() {
  const resumes = [
    {
      name: "Frontend Resume.pdf",
      score: 88,
    },
    {
      name: "React Developer Resume.pdf",
      score: 92,
    },
    {
      name: "UIUX Resume.pdf",
      score: 85,
    },
  ];

  return (
    <div className="min-h-screen p-10">

      <h1 className="text-5xl font-bold mb-10">
        Resume History
      </h1>

      <div className="grid gap-5">

        {resumes.map((resume, index) => (
          <div
            key={index}
            className="bg-white shadow-xl p-6 rounded-2xl flex justify-between"
          >
            <h2>{resume.name}</h2>

            <span className="font-bold text-blue-600">
              {resume.score}/100
            </span>
          </div>
        ))}

      </div>
    </div>
  );
}