import { View, Text, TouchableOpacity } from 'react-native';

export function Header({ isLoggedIn, userName, onLogin, onLogout }) {
  return (
    <View>
      <Text accessibilityRole="header">My App</Text>
      {isLoggedIn ? (
        <>
          <Text>Welcome, {userName}!</Text>
          <TouchableOpacity accessibilityRole="button" onPress={onLogout}>
            <Text>Log Out</Text>
          </TouchableOpacity>
        </>
      ) : (
        <TouchableOpacity accessibilityRole="button" onPress={onLogin}>
          <Text>Log In</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}
