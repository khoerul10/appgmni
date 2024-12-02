import { jwtDecode } from 'jwt-decode';

export const decodeToken = token => {
  try {
    // Decode the token
    const decoded = jwtDecode(token);

    const { exp, iat, ...filteredDecoded } = decoded;

    return filteredDecoded;
  } catch (error) {
    console.error('Invalid token:', error.message);
    return null;
  }
};
