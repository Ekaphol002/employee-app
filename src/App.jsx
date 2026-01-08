import { useState, useEffect } from 'react'
import EmployeeRow from './Component/EmployeeCard.jsx'
import './App.css'
import { supabase } from './supabaseClient.js'



function App() {
  const [employees, setEmployees] = useState([])
  const [formdata, setFormdata] = useState({
    name: '',
    position: '',
    department: '',
    salary: '',
    image: ''
  })

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    let { data, error } = await supabase
      .from('employees')
      .select('*')
      .order('id', { ascending: true });

    if (error) {
      console.log('Error ดึวข้อมูล:', error);
    } else {
      setEmployees(data);
    }
  }

  const [isOpen, setIsopen] = useState(false);
  const [editingId, setEditingId] = useState(null);

  const [editFormData, setEditFormData] = useState({
    name: "",
    position: "",
    department: "",
    salary: "",
    image: ""
  })

  const [searchTerm, setSearchTerm] = useState("");


  const handleChange = (e) => {
    setFormdata({
      ...formdata,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const employeeData = {
        name: formdata.name,
        position: formdata.position,
        department: formdata.department,
        salary: parseFloat(formdata.salary),
        image: formdata.image || `https://robohash.org/${formdata.name}${Date.now()}?set=set1`
      }

      if (editingId) {
        const { error } = await supabase
          .from('employees')
          .update(employeeData)
          .eq('id', editingId)

        if (error) throw error;

      } else {
        const { error } = await supabase
          .from('employees')
          .insert([employeeData])

        if (error) throw error;
      }

      fetchEmployees();
      setIsopen(false);
      setFormdata({ name: '', position: '', department: '', salary: '', image: '' });
      setEditingId(null);

    } catch (error) {
      alert('เกิดข้อผิดพลาด: ' + error.message);
    }
  }

  const handleDelete = async (id) => {
    if (confirm("คุณต้องการลบพนักงานคนนี้หรือไม่?")) {

      const { error } = await supabase
        .from('employees')
        .delete()
        .eq('id', id)

      if (error) {
        alert('ลบข้อมูลไม่สำเร็จ' + error.message)
      } else {
        fetchEmployees();
      }
    }
  }

  const handleEditClick = (employee) => {
    setEditingId(employee.id);
    setEditFormData(employee);
  }

  const handleEditChange = (e) => {
    setEditFormData({ ...editFormData, [e.target.name]: e.target.value });
  }

  const handleSaveEdit = async (id) => {
    const { error } = await supabase
      .from('employees')
      .update({
        name: editFormData.name,
        position: editFormData.position,
        department: editFormData.department,
        salary: parseFloat(editFormData.salary)
      })
      .eq('id', id)

    if (error) {
      alert('แก้ไขไม่สำเร็จ')
    } else {
      fetchEmployees();
      setEditingId(null)
    }
  }

  const filteredEmployees = employees.filter((emp) => {
    const text = searchTerm.toLowerCase();

    return (
      emp.name.toLowerCase().includes(text) ||
      emp.department.toLowerCase().includes(text) ||
      emp.position.toLowerCase().includes(text)
    );
  });

  return (
    <div className="min-h-screen bg-slate-100 p-10 font-sans">
      <div className="text-[27px] md:text-5xl font-bold text-center p-10 text-slate-800">
        รายชื่อพนักงานในบริษัท
      </div>

      {isOpen && (
        <div className="fixed inset-0 bg-black/50 flex justify-center items-center z-50 backdrop-blur-sm">
          <div className="bg-white p-5 md:p-8 rounded-xl w-[90%] md:w-full max-w-lg relative animate-bounce-in max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsopen(false)}
              className="absolute top-4 right-4 text-gray-500 hover:text-red-500"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
            <h2 className="text-xl font-bold mb-4 text-gray-800">
              {editingId ? 'แก้ไขข้อมูลพนักงาน' : 'เพิ่มรายชื่อพนักงานใหม่'}
            </h2>
            <form onSubmit={handleSubmit}>
              <div className="grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600">ชื่อ-นามสกุล</label>
                  <input
                    type="text"
                    name="name"
                    value={formdata.name}
                    onChange={handleChange}
                    placeholder="กรุณากรอกชื่อ-นามสกุล"
                    className="w-full border p-2 rounded-xl mt-1 foucs:outline-none focus:border-green-500"
                    required
                  ></input>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mt-2">ตำแหน่ง</label>
                  <input
                    type="text"
                    name="position"
                    value={formdata.position}
                    onChange={handleChange}
                    placeholder="กรุณากรอกตำแหน่ง"
                    className="w-full border p-2 rounded-xl mt-1 foucs:outline-none focus:border-green-500"
                    required
                  ></input>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mt-2">แผนก</label>
                  <select
                    name="department"
                    value={formdata.department}
                    onChange={handleChange}
                    placeholder="กรุณาเลือกแผนก"
                    className="w-full border p-2 rounded-xl mt-1 foucs:outline-none focus:border-green-500"
                    required
                  >
                    <option value="">--กรุณาเลือกแผนก--</option>
                    <option value="Engineering">Engineering</option>
                    <option value="Design">Design</option>
                    <option value="Marketing">Marketing</option>
                    <option value="Human Resources">Human Resources</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mt-2">เงินเดือน</label>
                  <input
                    type="text"
                    name="salary"
                    value={formdata.salary}
                    onChange={handleChange}
                    placeholder="กรุณากรอกเงินเดือน"
                    className="w-full border p-2 rounded-xl mt-1 foucs:outline-none focus:border-green-500"
                    required
                  ></input>
                </div>
              </div>
              <button 
                type="submit"
                className={`w-full text-white mt-4 font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline ${editingId ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
                  }`}
              >
                {editingId ? 'บันทึกการแก้ไข' : 'บันทึกข้อมูล'}
              </button>
            </form>
          </div>
        </div>
      )}

      <div className="mb-6 max-w-4xl mx-auto">
        <div className="relative">
          <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <input
            type="text"
            placeholder="ค้นหาพนักงาน..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-gray-300 rounded-xl leading-5 bg-white placeholder-gay-500 focus:outline-none focus:placeholder-gray-400 focus:ring-2 focus:ring-blue-500 sm:text-sm transition duration-150 ease-in-out"></input>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:hidden pb-24">
        {filteredEmployees.map((emp) => (
          <div key={emp.id} className="rounded-xl overflow-hidden flex flex-col">
            <div className="bg-gray-800 p-4 flex items-center gap-4">
              <img
                src={emp.image}
                alt="Avatar"
                className="w-10 h-10 rounded-full border-2 border-white object-cover"
              />
              <div>
                <h3 className="font-bold text-white text-3xl tracking-wide">{emp.name}</h3>
              </div>
            </div>


            <div className="bg-white p-4 border-gray-800">

              <div className="flex justify-between items-end mb-4">
                <div className="space-y-1">
                  <div><span className="font-semibold text-gray-700 text-xl">ตำแหน่ง: </span><span className="text-gray-500 text-xl">{emp.position}</span></div>
                  <div><span className="font-semibold text-gray-700 text-xl">แผนก: </span><span className="text-gray-500 text-xl">{emp.department}</span></div>
                </div>
                <div className="text-green-600 font-bold text-xl">
                  {Number(emp.salary).toLocaleString()}
                </div>
              </div>


              <hr className="border-gray-200 mb-1"></hr>

              <div className="flex justify-end gap-1">
                <button
                  onClick={() => {
                    setFormdata(emp);
                    setEditingId(emp.id);
                    setIsopen(true);
                  }}
                  className="flex items-center gap-1 text-yellow-500 hover:text-yellow-600 px-3 py-2 rounded-lg transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                </button>

                <button
                  onClick={() => handleDelete(emp.id)}
                  className="flex items-center gap-1 text-red-500 hover:text-red-700 px-3 py-2 rounded-lg transition"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path></svg>
                </button>
              </div>
            </div>
          </div>

        ))}
        <button
          onClick={() => {
            setFormdata({
              name: '',
              position: '',
              department: '',
              salary: '',
              image: ''
            });
            setEditingId(null);
            setIsopen(true);
          }}
          className="fixed bottom-6 right-6 bg-gray-800 text-white p-3 rounded-full hover:bg-black transition-all transform hover:scale-110 hover:scale-110 flex items-center gap-2 z-50 md:hidden"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
          <span className="font-bold pr-1">เพิ่ม</span>
        </button>
      </div>

      <div className="hidden md:block bg-white rounded-lg overflow-hidden overflow-x-auto">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead className="bg-gray-800 text-white">
            <tr>
              <th className="p-4">ชื่อพนักงาน</th>
              <th className="p-2">ตำแหน่ง</th>
              <th className="p-4">แผนก</th>
              <th className="p-2">เงินเดือน</th>
              <th className="p-1"></th>
              <th className='p-1'>
                <button onClick={() => setIsopen(!isOpen)} className={`
                w-8 h-8 text-white font-bold flex items-center
                justify-end transition-transform duration-200
                ${isOpen ? ' ' : 'rotate-45'}
                `}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map((emp) => (
              <EmployeeRow
                key={emp.id}
                employee={emp}
                onDelete={handleDelete}
                isEditing={editingId === emp.id}
                editData={editFormData}
                onEditClick={handleEditClick}
                onEditChange={handleEditChange}
                onSave={handleSaveEdit}
                onCancel={() => setEditingId(null)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default App
