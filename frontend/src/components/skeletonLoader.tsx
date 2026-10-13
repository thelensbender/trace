export default function SkeletonLoader() {
  return (
    <div className="animate-pulse flex px-3 md:px-5 w-full flex-col gap-5">
      <div className="flex flex-col gap-2">
        <div className="w-4/7 h-9 rounded-md bg-gray-300/50"></div>
        <div className=" w-7/9 h-3 rounded-md bg-gray-300/50"></div>
      </div>
      {/* Headings */}
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h2 className="rounded-md bg-gray-300/50 h-5 w-4/13"></h2>
          <p className="h-3 w-2/13 rounded-md bg-gray-300/50"></p>
        </div>
        <div className="flex flex-col gap-3">
          <VehicleListSkeleton />
          <VehicleListSkeleton />
          <VehicleListSkeleton />
          <VehicleListSkeleton />
        </div>
      </div>
    </div>
  );
}

function VehicleListSkeleton() {
  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="p-3 flex items-center justify-between rounded-lg shadow-sm w-full">
        <div className="flex items-center gap-3 w-full">
          {/* Vehicle Icon */}
          <div className="p-5 rounded-full flex items-center bg-gray-300/50"></div>
          <div className="flex flex-col gap-2 w-full">
            <p className="w-5/11 h-5 rounded-md bg-gray-300/50"></p>
            <p className="w-6/11 h-2.5 rounded-md bg-gray-300/50"> </p>
          </div>
        </div>

        <div className={`w-1/5 h-3 rounded-md bg-gray-300/50`}></div>
      </div>
    </div>
  );
}
