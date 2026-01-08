const EmployeeRow = ({ 
    employee,
    onDelete,
    isEditing,
    editData,
    onEditClick,
    onEditChange,
    onSave,
    onCancel
    }) => {
    return (
        <tr className="border-b border-gray-200 hover:bg-gray-50">
            <td className="p-4">
                {isEditing ? (
                    <input 
                      type="text" name="name"
                      value={editData.name} onChange={onEditChange}
                      className="border p-1 rounded-lg w-full"
                      />
                ) : (
                    <div className="flex items-center gap-3">
                    <img
                    src={employee.image}
                    alt={employee.name}
                    className="w-10 h-10 rounded-full object-cover"
                />
                <span className="font-bold text-gray-700">{employee.name}</span>
                </div>
                )}
            </td>

            
            <td className="p-2 text-gray-600">
                {isEditing ? (
                    <input 
                      type="text" name="position"
                      value={editData.position} onChange={onEditChange}
                      className="border p-1 rounded-lg w-full"
                      />
                ) : (
                    employee.position
                )}
            </td>

            <td className="p-2 text-gray-600">
                {isEditing ? (
                    <select name ="department" value={editData.department}
                    onChange={onEditChange} className="border p-1 rounded-lg w-full">
                        <option value="Engineering">Engineering</option>
                        <option value="Design">Design</option>
                        <option value="Marketing">Marketing</option>
                        <option value="Human Resources">Human Resources</option>
                    </select>
                ) : (
                    employee.department
                )}
            </td>

            <td className="p-2 text-green-600">
                {isEditing ? (
                <input 
                      type="number" name="salary"
                      value={editData.salary} onChange={onEditChange}
                      className="border p-1 rounded-lg w-full"
                      />
                ) : (
                    employee.salary.toLocaleString()
                )}
            </td>

            <td className="p-4 text-center flex justify-center gap-2">
                {isEditing ? (
                    <>
                        <button onClick={() => onSave(employee.id)} className="text-green-500 hover:text-green-700 mt-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
                        </button>
                        <button onClick={onCancel} className="text-gray-400 hover:text-gray-600 mt-1">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                        </button>
                    </>
                ) : (
                    <>
                        <button onClick={() => onEditClick(employee)}
                        className="text-yellow-500 hover:text-yellow-600 transition mt-1"
                        title="แก้ไข">
                            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>
                        </button>
                    </>
                )}
            </td>

            <td className="p-1">
                <button onClick={() => onDelete(employee.id)}
                    className="text-red-500 pb-3 hover:text-red-700 transition"
                    title="ลบข้อมูล">
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="3 6 5 6 21 6"></polyline>
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                    </svg>
                </button>

            </td>
        </tr>
    )
}

export default EmployeeRow