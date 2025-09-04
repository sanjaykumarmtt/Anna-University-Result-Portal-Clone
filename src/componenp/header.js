import { IoMdSettings } from "react-icons/io";
import { IoIosNotifications } from "react-icons/io";
import { FaGlobe } from "react-icons/fa";
import { ImSearch } from "react-icons/im";

function Heat() {
    return (
        <div className="flex justify-between p-5">
            <div className="font-bold text-xl">ADMIN</div>
            <ul className="flex gap-3 text-xl">
                <li><IoMdSettings/></li>
                <li><IoIosNotifications /></li>
                <li><FaGlobe /></li>
                <li><ImSearch /></li>
            </ul>

        </div>

    )
}
export default Heat