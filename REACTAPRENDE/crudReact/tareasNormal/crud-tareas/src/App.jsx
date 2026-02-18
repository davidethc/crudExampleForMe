import React, { useState, useEffect } from 'react';


const App = () => {
  const [tareas,setTareas] = useState([]);
  const [nuevaTarea,setNuevaTarea]= useState("");
  const[editando,setEditando]= useState(null);
  const[textoEditado,setTextoEditado]=useState("");

  useEffect(() => {
    console.log('Tareas actuales:', tareas);
  }, [tareas]);





const agregarTarea = () => {
  if (nuevaTarea.trim()) {
    const nueva = { id: Date.now(), texto: nuevaTarea };
    console.log("Nueva tarea:", nueva);
    setTareas([...tareas, nueva]);
    setNuevaTarea("");
  }
};



  const eliminarTarea = (id)=>{
    setTareas(tareas.filter((tarea)=>tarea.id !== id));
  }

  const editarTarea =(id,texto)=>{
    setEditando(id);
    setTextoEditado(texto);
  }

  const guardarTarea =(id)=>{
    setTareas(tareas.map(tarea=>
      tarea.id === id ? {...tarea,texto:textoEditado} : tarea
    ));
    setEditando(null);
    setTextoEditado("");
  }





  return (
    <div style= {{maxWidth:"400px",margin:"0 auto",padding:"20px",fontFamily:"Arial, sans-serif"}}>
      //crud
      <h1> Crud de tareas (React)</h1>

      <input 
      type="text"
      value={nuevaTarea}
      onChange={(e)=>setNuevaTarea(e.target.value)}

      ></input>
      <button onClick={agregarTarea}
      
      
      >Agregar Tarea</button>

      <ul>
        {tareas.map((tarea) => (
          <li key={tarea.id}>
            {editando === tarea.id ? (
              <>
                <input
                  type="text"
                  value={textoEditado}
                  onChange={(e) => setTextoEditado(e.target.value)}
                />
                <button onClick={() => guardarTarea(tarea.id)}>Guardar</button>
              </>
            ) : (
              <>
                {tarea.texto}
                <button onClick={() => editarTarea(tarea.id, tarea.texto)}>Editar</button>
                <button onClick={() => eliminarTarea(tarea.id)}>Eliminar</button>
              </>
            )}
          </li>
        ))}
      </ul>




    </div>
  );
}
        
   





export default App;
