import { useEffect, useState } from "react";
import api from "../../api/api";

export default function AdminDashboard() {
    const [blogs, setBlogs] = useState([]);

    useEffect(() => {
        api.get("/blogs").then((res) => setBlogs(res.data));
    }, []);

    const deleteBlog = async (id) => {
        await api.delete(`/blogs/${id}`);
        setBlogs(blogs.filter((b) => b._id !== id));
    };

    return (
        <div className="p-6">
            <h1 className="text-3xl font-bold mb-4">Admin Dashboard</h1>

            <table className="w-full border">
                <thead>
                    <tr className="border bg-gray-100">
                        <th>Image</th>
                        <th>Title</th>
                        <th>Category</th>
                        <th>Delete</th>
                    </tr>
                </thead>

                <tbody>
                    {blogs.map((blog) => (
                        <tr key={blog._id} className="border">
                            <td>
                                <img src={blog.image} className="w-20 h-12 object-cover" />
                            </td>
                            <td>{blog.title}</td>
                            <td>{blog.category}</td>
                            <td>
                                <button
                                    className="bg-red-500 text-white px-3 py-1 rounded"
                                    onClick={() => deleteBlog(blog._id)}
                                >
                                    ❌ Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}
