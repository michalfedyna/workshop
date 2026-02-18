import { View, Text, TextInput, TouchableOpacity } from 'react-native';

export function ProfileCard({ name, email, onEdit }) {
  return (
    <View testID="profile-card">
      <Text accessibilityRole="header">{name}</Text>
      <Text>{email}</Text>
      <TextInput placeholder="Search..." />
      <TouchableOpacity accessibilityRole="button" onPress={onEdit}>
        <Text>Edit Profile</Text>
      </TouchableOpacity>
    </View>
  );
}
