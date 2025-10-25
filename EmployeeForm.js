import { useState } from 'react';

export default function EmployeeForm() {
  const [form, setForm] = useState({
    name: '', designation: '', location: '', salary: ''
  });

  const handleChange = e => setForm({...form, [e.target.name]: e.target.value});
  const handleSubmit = e => {
    e.preventDefault();
    // NOTE: per assignment, we do NOT post data. We'll just show it in console.
    console.log('Form data (not sent):', form);
    alert('Form captured locally. Check console (no data was sent).');
  };

  return (
    <div className="container mt-4">
      <h3>Employee Form</h3>
      <form onSubmit={handleSubmit} className="mt-3">
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input name="name" value={form.name} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Designation</label>
          <input name="designation" value={form.designation} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Location</label>
          <input name="location" value={form.location} onChange={handleChange} className="form-control" />
        </div>
        <div className="mb-3">
          <label className="form-label">Salary</label>
          <input name="salary" value={form.salary} onChange={handleChange} className="form-control" />
        </div>
        <button className="btn btn-primary" type="submit">Save (local)</button>
      </form>
    </div>
  );
}
