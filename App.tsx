import { StatusBar } from 'expo-status-bar';
import { TextInput, Text, View, Pressable } from 'react-native';

import { globalStyle } from './stylesheet/stylesheet'
import { TaskItem } from './components/TaskItem'
import { useTodos } from './hooks/useTodos';



export default function App() {
  const { task, setTask, tasks, addTask, toggleTask, removeTask } = useTodos();

  return (
    <View style={globalStyle.container}>
      <StatusBar style="auto" />
      <Text style={globalStyle.title}>My tasks</Text>

      <View style={globalStyle.inputRow}>
        <TextInput
          style={globalStyle.input}
          onChangeText={setTask}
          value={task}
          placeholder="Add a task..."
          placeholderTextColor="#94A3B8"
          keyboardType="default"
          returnKeyType="done"
          onSubmitEditing={() => {
            addTask();
          }}
        />
        <Pressable
          style={({ pressed }) => [
            globalStyle.addButton,
            pressed && globalStyle.addButtonPressed,
          ]}
          onPress={() => {
            addTask();
          }}
        >
          <Text style={globalStyle.addButtonText}>Add</Text>
        </Pressable>
      </View>

      <Text style={globalStyle.sectionTitle}>Tasks ({tasks.length})</Text>
      <View style={globalStyle.taskList}>
        {tasks.length === 0 ? (
          <Text style={globalStyle.emptyState}>Your tasks will appear here.</Text>
        ) : (
          tasks.map(item => (
            <TaskItem
              key={item.id}
              task={item.task}
              completed={item.completed}
              btnToggle={() => {
                toggleTask(item.id);
              }}
              btnRemove={() => {
                removeTask(item.id)
              }}
            />
          ))
        )}
      </View>
    </View>
  );
}
