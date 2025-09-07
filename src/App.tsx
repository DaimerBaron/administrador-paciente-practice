import PatientForm from "./components/PatienForm"
import PatienList from "./components/PatienList"

function App() {

  return (
    <>
      <div className="container mx-auto mt-4">
        <h1 className="font-black text-4xl text-center md:w-2/3 md:mx-auto">Seguimiento de Pascientes {''}
          <span className="text-indigo-600">Veterinaria</span>
        </h1>
        <div className="mt-12 md:flex">
          <PatientForm />
          <PatienList />
        </div>
      </div>
    </>
  )
}

export default App
