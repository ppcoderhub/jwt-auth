
import { useState } from 'react';
import axios from 'axios';

const API = 'http://localhost:5000';

function Dashboard() {
  const token = localStorage.getItem('token');

  const headers = {
    Authorization: `Bearer ${token}`
  };

  const [profile, setProfile] = useState({
    name: '',
    email: '',
    phone: ''
  });

  const [profileImage, setProfileImage] = useState('');
  const [picture, setPicture] = useState(null);
  const [selectedFile, setSelectedFile] = useState(null);
  const [files, setFiles] = useState([]);
  const [message, setMessage] = useState('');

  // GET PROFILE
  const getProfile = async () => {
    try {
      const response = await axios.get(
        `${API}/profile`,
        { headers }
      );

      const user = response.data.user;

      setProfile({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || ''
      });

      setProfileImage(
        user.profilePicture
          ? `${API}/uploads/${user.profilePicture}`
          : ''
      );

      setMessage('Profile loaded successfully');

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Profile loading failed'
      );
    }
  };

  // INPUT CHANGE
  const handleChange = (e) => {
    setProfile({
      ...profile,
      [e.target.name]: e.target.value
    });
  };

  // UPDATE PROFILE
  const updateProfile = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.put(
        `${API}/profile`,
        profile,
        { headers }
      );

      setMessage(response.data.message);
      await getProfile();

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Update failed'
      );
    }
  };

  // UPLOAD PROFILE PICTURE
  const uploadPicture = async (e) => {
    e.preventDefault();

    if (!picture) {
      setMessage('Please select a picture');
      return;
    }

    const formData = new FormData();
    formData.append('profilePicture', picture);

    try {
      const response = await axios.put(
        `${API}/api/profile/picture`,
        formData,
        { headers }
      );

      setMessage(response.data.message);
      setPicture(null);

      await getProfile();
      e.target.reset();

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Picture upload failed'
      );
    }
  };

  // UPLOAD FILE
  const uploadFile = async (e) => {
    e.preventDefault();

    if (!selectedFile) {
      setMessage('Please select a file');
      return;
    }

    const formData = new FormData();
    formData.append('file', selectedFile);

    try {
      const response = await axios.post(
        `${API}/api/files/upload`,
        formData,
        { headers }
      );

      setMessage(response.data.message);
      setSelectedFile(null);
      e.target.reset();

      await getFiles();

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'File upload failed'
      );
    }
  };

  // GET FILES
  const getFiles = async () => {
    try {
      const response = await axios.get(
        `${API}/api/files`,
        { headers }
      );

      setFiles(response.data);
      setMessage('Files loaded successfully');

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Unable to load files'
      );
    }
  };

  // DOWNLOAD FILE
  const downloadFile = async (id, fileName) => {
    try {
      const response = await axios.get(
        `${API}/api/files/download/${id}`,
        {
          headers,
          responseType: 'blob'
        }
      );

      const url = window.URL.createObjectURL(response.data);
      const link = document.createElement('a');

      link.href = url;
      link.download = fileName;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      setMessage('File downloaded successfully');

    } catch (error) {
      setMessage('Download failed');
    }
  };

  // DELETE FILE
  const deleteFile = async (id) => {
    if (!window.confirm('Are you sure you want to delete this file?')) {
      return;
    }

    try {
      const response = await axios.delete(
        `${API}/api/files/${id}`,
        { headers }
      );

      setMessage(response.data.message);
      await getFiles();

    } catch (error) {
      setMessage(
        error.response?.data?.message || 'Delete failed'
      );
    }
  };

  return (
    <div className="container">

      <h1>My Dashboard</h1>
      <p>Profile and File Management</p>

      {message && <p className="message">{message}</p>}

      <div className="dashboard-grid">

        {/* PROFILE MANAGEMENT */}
        <section className="card">

          <h2>Profile Management</h2>

          <button type="button" onClick={getProfile}>
            View Profile
          </button>

          <form onSubmit={updateProfile}>

            <label>Full Name</label>
            <input
              name="name"
              value={profile.name}
              onChange={handleChange}
              placeholder="Enter name"
            />

            <label>Email</label>
            <input
              type="email"
              name="email"
              value={profile.email}
              onChange={handleChange}
              placeholder="Enter email"
            />

            <label>Phone</label>
            <input
              name="phone"
              value={profile.phone}
              onChange={handleChange}
              placeholder="Enter phone"
            />

            <button type="submit">
              Update Profile
            </button>

          </form>

          <hr />

          <h3>Profile Picture</h3>

          {profileImage && (
            <img
              src={profileImage}
              alt="Profile"
              width="120"
              height="120"
              style={{
                borderRadius: '50%',
                objectFit: 'cover'
              }}
            />
          )}

          <form onSubmit={uploadPicture}>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setPicture(e.target.files[0])}
            />

            <button type="submit">
              Upload Picture
            </button>

          </form>

        </section>

        {/* FILE MANAGEMENT */}
        <section className="card">

          <h2>File Management</h2>

          <form onSubmit={uploadFile}>

            <label>Select Document</label>

            <input
              type="file"
              onChange={(e) => setSelectedFile(e.target.files[0])}
            />

            <button type="submit">
              Upload File
            </button>

          </form>

          <hr />

          <h3>My Uploaded Files</h3>

          <button type="button" onClick={getFiles}>
            View My Files
          </button>

          {files.length === 0 && (
            <p>No files uploaded yet.</p>
          )}

          {files.map((file) => (
            <div className="file-item" key={file._id}>

              <p>{file.originalName}</p>

              <button
                type="button"
                onClick={() => downloadFile(file._id, file.originalName)}
              >
                Download
              </button>

              <button
                type="button"
                onClick={() => deleteFile(file._id)}
              >
                Delete
              </button>

            </div>
          ))}

        </section>

      </div>
    </div>
  );
}

export default Dashboard;
