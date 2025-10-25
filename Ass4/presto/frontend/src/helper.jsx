import axios from 'axios';

export const getPresentations = async (token) => {
  try {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    const presentations = response.data.store.presentations;
    return presentations;
  } catch (error) {
    console.error('Error fetching presentations', error);
  }
}

export const putStore = async (data, token) => {
  try {
    await axios.put('http://localhost:5005/store', { store: data }, {
      headers: {
        Authorization: token,
      }
    });
  } catch (err) {
    alert(err);
  }
}

export const getStore = async (token) => {
  try {
    const response = await axios.get('http://localhost:5005/store', {
      headers: {
        Authorization: token,
      },
    });
    return response.data.store;
  } catch (err) {
    alert(err);
  }
};
