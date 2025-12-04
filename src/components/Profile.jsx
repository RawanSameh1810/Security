

const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:5001'
useEffect(() => {
    const fetchUser = async () => {
      try {
        const accesstoken = localStorage.getItem('accesstoken');
        const res = await axios.get(`${apiUrl}/user/get-info`, {
          headers: { accesstoken }
        });
        setUser(res.data.user);
      } catch (error) {
        console.error("Error fetching user:", error);
        alert(error.response?.data?.message || "Error loading user info");
      }
    };
    fetchUser();
  }, []);
  