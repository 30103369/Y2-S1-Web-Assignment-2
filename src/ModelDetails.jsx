import { useState, useEffect } from "react"
import { useParams } from "react-router-dom"
import { supabase } from "./supabase"

export default function ModelDetails()
{
    const {id} = useParams();
    const [modeldata, setModelData] = useState(null);
    useEffect(
        () => {
            const fetchModelData = async () => {
                const {data, error} = await supabase.from('SCP Information').select('*').eq('id', id).single();
                if(error)                {
                    console.error(error)
                }
                else                {
                    setModelData(data)
                }
            }
            fetchModelData();
        }, [id]
    )
    return(
        <div className="row justify-content-center">
            <div className="col-lg-8">
                {
                    modeldata ? (
                        <div className="card shadow-sm">
                            <div className="card-body">
                                <h1 className="card-title display-6">{modeldata.Subject}</h1>
                                <h2 className="h5 text-secondary mb-3">Class: {modeldata.Class}</h2>
                                <p className="card-text">{modeldata.Description}</p>
                                <p className="mt-4"><strong>Containment:</strong> {modeldata.Containment}</p>
                            </div>
                        </div>
                    ) : (
                        <div className="text-center py-5">
                            <div className="spinner-border text-primary" role="status">
                                <span className="visually-hidden">Loading...</span>
                            </div>
                        </div>
                    )
                }
            </div>
        </div>
    )
}