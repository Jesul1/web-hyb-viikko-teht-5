import { Pressable, Text, View } from 'react-native';
import { globalStyle } from '../stylesheet/stylesheet';

type TaskProps = {
  task: string;
  completed: boolean;
  btnToggle: () => void;
  btnRemove: () => void;
};

export function TaskItem({ task, completed, btnToggle: btnToggle, btnRemove:  btnRemove}: TaskProps) {
  return (
    <View style={globalStyle.taskRow}>
      <Pressable
        style={({ pressed }) => [
          globalStyle.task,
          pressed && globalStyle.taskPressed,
        ]}
        onPress={btnToggle}
        accessibilityRole="checkbox"
        accessibilityState={{ checked: completed }}
      >
        <Text style={[globalStyle.taskText, completed && globalStyle.taskCompleted]}>
          {task}
        </Text>
      </Pressable>
    
      <Pressable style={globalStyle.removeButton} onPress={btnRemove}>
        <Text style={globalStyle.taskText}>X</Text>
      </Pressable>
    </View>
  );
}