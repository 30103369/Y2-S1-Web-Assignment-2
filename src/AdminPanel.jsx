import { useState, useEffect } from "react"
import {supabase} from "./supabase"

export default function AdminPanel()
{
    const [models, setModels] = useState([])
    const [newRecord, setNewRecord] = useState(
        {
            Subject: '',
            Class: '',
            Description: '',
            Containment: ''
        }
    )
    const [editRecord, setEditRecord] = useState(null)

    useEffect(
        () => {
            const fetchModels = async () => {
                const { data, error } = await supabase.from('SCP Information').select('*')
                if(error)
                {
                    console.error(error)
                }
                else
                {
                    setModels(data)
                }
            }
            fetchModels()
        }, []

        )

        const AddRecord = async () => {
            await supabase.from('SCP Information').insert([newRecord])
            setNewRecord(
            {
                Subject: '',
                Class: '',
                Description: '',
                Containment: ''
            }
        )
        window.location.reload()
        }

        const deleteRecord = async (id) => {
            await supabase.from('SCP Information').delete().eq('id', id)
            window.location.reload()
        }

        const startEditing = (model) => {
            setEditRecord(model)
        }

        const saveEdit = async (id) => {
            await supabase.from('SCP Information').update(editRecord).eq('id', id)
            setEditRecord(null)
            window.location.reload()
        }
    return (
        <div>
            <h1>Admin Panel</h1>
            <p>Create, edit, or remove SCP records from the database.</p>

            <section>
                <h2>Existing Records</h2>
                {models.map((model) => (
                    <div key={model.id}>
                        {editRecord && editRecord.id === model.id ? (
                            <>
                                <input value={editRecord.Subject} onChange={(e) => setEditRecord({ ...editRecord, Subject: e.target.value })} placeholder="Subject" />
                                <input value={editRecord.Class} onChange={(e) => setEditRecord({ ...editRecord, Class: e.target.value })} placeholder="Class" />
                                <textarea value={editRecord.Description} onChange={(e) => setEditRecord({ ...editRecord, Description: e.target.value })} placeholder="Description" rows="2" />
                                <input value={editRecord.Containment} onChange={(e) => setEditRecord({ ...editRecord, Containment: e.target.value })} placeholder="Containment" />
                                <button onClick={() => saveEdit(model.id)}>Save</button>
                                <button onClick={() => setEditRecord(null)}>Cancel</button>
                            </>
                        ) : (
                            <>
                                <h3>{model.Subject}</h3>
                                <p>Class: {model.Class}</p>
                                <button onClick={() => startEditing(model)}>Edit</button>
                                <button onClick={() => deleteRecord(model.id)}>Delete</button>
                            </>
                        )}
                    </div>
                ))}
            </section>

            <section>
                <h2>Add New Record</h2>
                <div>
                <input value={newRecord.Subject} onChange={(e) => setNewRecord({ ...newRecord, Subject: e.target.value })} placeholder="Subject" />
                </div>
                <input value={newRecord.Class} onChange={(e) => setNewRecord({ ...newRecord, Class: e.target.value })} placeholder="Class" />
                <div>
                <textarea value={newRecord.Description} onChange={(e) => setNewRecord({ ...newRecord, Description: e.target.value })} placeholder="Description" rows="3" />
                </div>
                <input value={newRecord.Containment} onChange={(e) => setNewRecord({ ...newRecord, Containment: e.target.value })} placeholder="Containment" />
                <div>
                <button onClick={AddRecord}>Add Record</button>
                </div>
            </section>
        </div>
    )
}