import { useSelector } from "react-redux";

import RenderCartCourses from "./RenderCartCourses";
import RenderTotalAmount from "./RenderTotalAmount";

export default function Cart() {
  const { total, totalItems } = useSelector((state) => state.cart);

  return (
    <div className="px-4 sm:px-6 lg:px-8">
      <h1 className="mb-6 sm:mb-10 text-2xl sm:text-3xl font-semibold text-richblack-5">
        Cart
      </h1>

      <p className="border-b border-b-richblack-400 pb-2 text-sm sm:text-base font-semibold text-richblack-400">
        {totalItems} Courses in Cart
      </p>

      {total > 0 ? (
        <div className="mt-6 sm:mt-8 flex flex-col-reverse lg:flex-row lg:items-start gap-y-6 lg:gap-x-10">
          {/* Courses */}
          <div className="w-full lg:flex-1 mb-8 lg:mb-0">
            <RenderCartCourses />
          </div>

          {/* Total Amount */}
          <div className="w-full sm:w-[70%] md:w-[60%] lg:w-[30%] mx-auto lg:mx-0">
            <RenderTotalAmount />
          </div>
        </div>
      ) : (
        <p className="mt-14 text-center text-lg sm:text-2xl lg:text-3xl text-richblack-100">
          Your cart is empty
        </p>
      )}
    </div>
  );
}
