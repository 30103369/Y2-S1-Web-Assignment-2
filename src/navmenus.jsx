import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {supabase} from "./supabase"

export default function NavMenus()
{
    const [model, setModel] = useState([]);

    useEffect(
        () => {
            const fetchModels = async () => {
                const {data,error} = await supabase.from('SCP Information').select('id, Subject');
                if(error)
                {
                    console.error(error)
                }
                else
                {
                    setModel(data)
                }
            }
            fetchModels();
        }, []
    )

    return(
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">SCP Database</Link>
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link" to="/admin">Admin Panel</Link>
                        </li>
                    </ul>
                    <ul className="navbar-nav ms-auto flex-row flex-wrap">
                        {
                            model.map((models) => (
                                <li key={models.id} className="nav-item me-2">
                                    <Link className="nav-link px-2" to={`/model/${models.id}`}>{models.Subject}</Link>
                                </li>
                            ))
                        }
                    </ul>
                </div>
            </div>
        </nav>
    )
}
