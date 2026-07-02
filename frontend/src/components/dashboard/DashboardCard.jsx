function DashboardCard({
  title,
  value,
  icon,
  color
}) {
  return (
    <div
      className="
        bg-white
        rounded-xl
        shadow-md
        p-5
        flex
        items-center
        justify-between
        hover:shadow-lg
        transition
      "
    >
      <div>
        <h3 className="text-gray-500">
          {title}
        </h3>

        <h1 className="text-3xl font-bold mt-2">
          {value}
        </h1>
      </div>


      <div
        className={`
          ${color}
          p-4
          rounded-full
          text-white
        `}
      >
        {icon}
      </div>

    </div>
  );
}

export default DashboardCard;