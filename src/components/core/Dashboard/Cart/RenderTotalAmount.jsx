import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import IconBtn from "../../../common/IconBtn";
import { buyCourse } from "../../../../services/operations/studentFeaturesAPI";

export default function RenderTotalAmount() {
  const { total, cart } = useSelector((state) => state.cart);
  const { token } = useSelector((state) => state.auth);
  const { user } = useSelector((state) => state.profile);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleBuyCourse = () => {
    const courses = cart.map((course) => course._id);
    buyCourse(token, courses, user, navigate, dispatch);
  };

  return (
    <>
      {/* Desktop / Tablet Card */}
      <div className="hidden sm:block min-w-[280px] rounded-md border border-richblack-700 bg-richblack-800 p-6">
        <p className="mb-1 text-sm font-medium text-richblack-300">Total:</p>
        <p className="mb-6 text-3xl font-medium text-yellow-100">₹ {total}</p>
        <IconBtn
          text="Buy Now"
          onclick={handleBuyCourse}
          customClasses="w-full justify-center"
        />
      </div>

      {/* Mobile Sticky Footer */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 flex items-center justify-between border-t border-richblack-700 bg-richblack-800 px-4 py-3 z-50">
        <div>
          <p className="text-xs text-richblack-300">Total</p>
          <p className="text-lg font-semibold text-yellow-100">₹ {total}</p>
        </div>
        <IconBtn
          text="Buy Now"
          onclick={handleBuyCourse}
          customClasses="px-4 py-2 text-sm"
        />
      </div>
    </>
  );
}

// import { useDispatch, useSelector } from "react-redux"
// import { useNavigate } from "react-router-dom"

// import IconBtn from "../../../common/IconBtn"
// import { buyCourse } from "../../../../services/operations/studentFeaturesAPI"

// export default function RenderTotalAmount() {
//   const { total, cart } = useSelector((state) => state.cart)
//   const { token } = useSelector((state) => state.auth)
//   const { user } = useSelector((state) => state.profile)
//   const navigate = useNavigate()
//   const dispatch = useDispatch()

//   const handleBuyCourse = () => {
//     const courses = cart.map((course) => course._id)
//     buyCourse(token, courses, user, navigate, dispatch)
//   }

//   return (
//     <div className="min-w-[280px] rounded-md border-[1px] border-richblack-700 bg-richblack-800 p-6">
//       <p className="mb-1 text-sm font-medium text-richblack-300">Total:</p>
//       <p className="mb-6 text-3xl font-medium text-yellow-100">₹ {total}</p>
//       <IconBtn
//         text="Buy Now"
//         onclick={handleBuyCourse}
//         customClasses="w-full justify-center"
//       />
//     </div>
//   )
// }
