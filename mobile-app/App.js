

import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';
import Header from './components/Header';
import MenuButton from './components/MenuButton';

export default function App() {
  const [screen, setScreen] = useState('login');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [taskName, setTaskName] = useState('');

  const [question, setQuestion] = useState('');
  const [studyAnswer, setStudyAnswer] = useState('');
  const [subjects, setSubjects] = useState('');
  const [studyHours, setStudyHours] = useState('');
  const [subjectDifficulties, setSubjectDifficulties] = useState('');
  const [studyPlan, setStudyPlan] = useState('');

  const [tasks, setTasks] = useState([
    { id: 1, title: 'Python Assignment', done: false },
    { id: 2, title: 'DBMS Record Work', done: false },
    { id: 3, title: 'DPCO Preparation', done: true },
  ]);

  const completed = tasks.filter(task => task.done).length;
  const pending = tasks.length - completed;

  const addTask = () => {
    if (!taskName.trim()) {
      Alert.alert('Please enter a task');
      return;
    }

    setTasks([
      ...tasks,
      { id: Date.now(), title: taskName.trim(), done: false },
    ]);
    setTaskName('');
  };

  const toggleTask = (id) => {
    setTasks(tasks.map(task =>
      task.id === id ? { ...task, done: !task.done } : task
    ));
  };

  
const handleLogin = async () => {
  if (!email.trim() || !password.trim()) {
    Alert.alert('Please enter email and password');
    return;
  }

  try {
    const response = await fetch(
      'http://10.17.123.33:3000/api/login',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: email.trim(),
          password: password,
        }),
      }
    );

    const data = await response.json();

    
if (response.ok) {
  await AsyncStorage.setItem('userToken', data.token);

  const savedToken = await AsyncStorage.getItem('userToken');

  Alert.alert(
    'Token Check',
    savedToken ? 'JWT Token saved successfully!' : 'Token not found!'
  );

  setScreen('home');
} else {
  Alert.alert('Login Failed', data.message);
}

} catch (error) {
  Alert.alert(
    'Connection Error',
    'Cannot connect to TaskMate server. Check your Wi-Fi.'
  );
}
};

const handleSignup = async () => {
  if (!name.trim() || !email.trim() ||
      !password.trim() || !confirmPassword.trim()) {
    Alert.alert('Please fill all fields');
    return;
  }

  if (password !== confirmPassword) {
    Alert.alert('Passwords do not match');
    return;
  }

  try {
    const response = await fetch(
      'http://10.17.123.33:3000/api/register',
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          password: password,
        }),
      }
    );

    const data = await response.json();

    if (response.ok) {
      Alert.alert('Success', 'Account created successfully!');
      setScreen('login');
    } else {
      Alert.alert('Signup Failed', data.message);
    }

  } catch (error) {
    Alert.alert(
      'Connection Error',
      'Cannot connect to TaskMate server. Check your Wi-Fi.'
    );
  }
};
  // Offline Study Assistant
  const askQuestion = () => {
    const q = question.trim().toLowerCase();

    if (!q) {
      Alert.alert('Please enter your study question');
      return;
    }

    const answers = [
      {
        words: ['python', 'what is programming'],
        answer:
          'Python is a high-level, interpreted programming language. ' +
          'It is easy to read and write. It is used in AI, data science, ' +
          'web development and automation.'
      },
      {
        words: ['list in python', 'python list', 'what is list'],
        answer:
          'A List in Python is an ordered and changeable collection. ' +
          'It allows duplicate values. Example: numbers = [10, 20, 30].'
      },
      {
        words: ['tuple', 'tuples'],
        answer:
          'A Tuple is an ordered collection in Python that cannot be changed ' +
          'after creation. Example: values = (10, 20, 30).'
      },
      {
        words: ['dictionary', 'python dictionary'],
        answer:
          'A Dictionary stores data in key-value pairs. ' +
          'Example: student = {"name": "Ravi", "age": 20}.'
      },
      {
        words: ['loop', 'for loop', 'while loop'],
        answer:
          'Loops are used to repeat a block of code. Python has for loops ' +
          'and while loops. A for loop is commonly used to iterate over a sequence.'
      },
      {
        words: ['function', 'functions in python'],
        answer:
          'A function is a reusable block of code that performs a specific task. ' +
          'In Python, functions are defined using the def keyword.'
      },
      {
        words: ['dbms', 'database management system'],
        answer:
          'DBMS stands for Database Management System. It is software used ' +
          'to store, organize, retrieve and manage data efficiently.'
      },
      {
        words: ['primary key'],
        answer:
          'A Primary Key uniquely identifies each record in a database table. ' +
          'It must contain unique values and cannot be NULL.'
      },
      {
        words: ['foreign key'],
        answer:
          'A Foreign Key is a field that connects one table to another. ' +
          'It refers to the Primary Key of another table.'
      },
      {
        words: ['normalization'],
        answer:
          'Normalization is the process of organizing data in database tables. ' +
          'It helps reduce data duplication and improve data consistency.'
      },
      {
        words: ['sql'],
        answer:
          'SQL stands for Structured Query Language. It is used to create, ' +
          'retrieve, update and delete data in relational databases.'
      },
      {
        words: ['cpu', 'central processing unit'],
        answer:
          'CPU stands for Central Processing Unit. It is the main processing ' +
          'unit of a computer. It executes instructions and controls operations.'
      },
      {
        words: ['alu'],
        answer:
          'ALU stands for Arithmetic Logic Unit. It performs arithmetic ' +
          'operations and logical comparisons inside the CPU.'
      },
      {
        words: ['cache memory', 'cache'],
        answer:
          'Cache memory is a small, high-speed memory located close to the CPU. ' +
          'It stores frequently used data and instructions to improve performance.'
      },
      {
        words: ['ram', 'random access memory'],
        answer:
          'RAM stands for Random Access Memory. It temporarily stores data ' +
          'and programs currently being used by the computer. It is volatile memory.'
      },
      {
        words: ['flip flop', 'flip-flop'],
        answer:
          'A Flip-Flop is a digital electronic circuit that stores one bit of data. ' +
          'It is commonly used in registers and memory circuits.'
      },
      {
        words: ['two complement', '2s complement', "2's complement"],
        answer:
          'Two’s complement is a method used to represent signed binary numbers. ' +
          'To find it, invert all bits and add 1 to the result.'
      },
      {
        words: ['physics'],
        answer:
          'Physics is the branch of science that studies matter, energy, motion ' +
          'and the laws that explain how the physical world works.'
      },
      {
        words: ['polarization', 'polarisation'],
        answer:
          'Polarization is the phenomenon in which the vibrations of light ' +
          'are restricted to a single plane perpendicular to the direction ' +
          'of propagation. It shows that light is a transverse wave.'
      },
      {
        words: ['chemistry'],
        answer:
          'Chemistry is the branch of science that studies matter, its properties, ' +
          'composition and the changes it undergoes.'
      },
      {
        words: ['mathematics', 'maths'],
        answer:
          'Mathematics is the study of numbers, quantities, patterns and shapes. ' +
          'For problem solving, identify the given values, choose the formula ' +
          'and solve step by step.'
      },
    ];

    const matched = answers.find(item =>
      item.words.some(word => q.includes(word))
    );

    if (matched) {
      setStudyAnswer(matched.answer);
    } else {
      setStudyAnswer(
        'I do not have a stored answer for this question yet. ' +
        'Try asking about Python, DBMS, CPU, ALU, RAM, Cache Memory, ' +
        'Flip-Flops, Polarization, Physics, Chemistry or Maths. ' +
        '\n\nStudy Tip: Break the topic into smaller parts, ' +
        'understand the basic concepts and practise examples.'
      );
    }
  };

  // Priority-Based Study Planner
  const createStudyPlan = () => {
    if (!subjects.trim() || !studyHours.trim() ||
        !subjectDifficulties.trim()) {
      Alert.alert(
        'Please enter subjects, difficulty levels and hours'
      );
      return;
    }

    const hours = Number(studyHours);

    if (!Number.isFinite(hours) || hours <= 0 || hours > 24) {
      Alert.alert('Enter valid study hours (up to 24)');
      return;
    }

    const subjectList = subjects
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);

    const difficultyList = subjectDifficulties
      .split(',')
      .map(d => d.trim().toLowerCase())
      .filter(Boolean);

    if (subjectList.length !== difficultyList.length) {
      Alert.alert(
        'Enter one difficulty level for each subject',
        'Example: Python, DBMS, Maths\nDifficult, Medium, Easy'
      );
      return;
    }

    const weights = {
      difficult: 3,
      medium: 2,
      easy: 1,
    };

    if (difficultyList.some(d => !weights[d])) {
      Alert.alert(
        'Invalid difficulty',
        'Use only Difficult, Medium or Easy.'
      );
      return;
    }

    const totalWeight = difficultyList.reduce(
      (sum, difficulty) => sum + weights[difficulty],
      0
    );

    const totalMinutes = Math.round(hours * 60);

    const allocations = difficultyList.map((difficulty, index) => {
      const exactMinutes =
        totalMinutes * weights[difficulty] / totalWeight;

      return {
        index,
        minutes: Math.floor(exactMinutes),
        remainder: exactMinutes - Math.floor(exactMinutes),
      };
    });

    let remaining = totalMinutes -
      allocations.reduce((sum, item) => sum + item.minutes, 0);

    allocations
      .slice()
      .sort((a, b) => b.remainder - a.remainder)
      .forEach(item => {
        if (remaining > 0) {
          allocations[item.index].minutes += 1;
          remaining--;
        }
      });

    const plan = subjectList.map((subject, index) => {
      const minutes = allocations[index].minutes;
      const hrs = Math.floor(minutes / 60);
      const mins = minutes % 60;

      let duration = '';

      if (hrs > 0) duration += `${hrs} hr `;
      if (mins > 0) duration += `${mins} min`;

      return (
        `${index + 1}. ${subject} ` +
        `(${difficultyList[index]}) - ${duration.trim()}`
      );
    }).join('\n');

    setStudyPlan(
      `YOUR PRIORITY STUDY PLAN\n\n${plan}\n\n` +
      'Study Tips:\n' +
      '• Focus more on difficult subjects.\n' +
      '• Take short breaks between sessions.\n' +
      '• Practise important questions.\n' +
      '• Revise what you studied.'
    );
  };
     

  // Reusable input props
  const inputProps = {
    placeholderTextColor: '#777777',
    selectionColor: '#4B55C5',
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Header styles={styles} />

      {screen === 'login' && (
        <>
          <Text style={styles.heading}>Welcome Back!</Text>
          <Text style={styles.subtitle}>Login to continue</Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TouchableOpacity
            onPress={() => Alert.alert(
              'Forgot Password?',
              'Please contact support to reset your password.'
            )}
          >
            <Text style={styles.forgot}>Forgot Password?</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleLogin}
          >
            <Text style={styles.buttonText}>Login</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setScreen('signup')}
          >
            <Text style={styles.secondaryText}>
              Don't have an account? Sign Up
            </Text>
          </TouchableOpacity>
        </>
      )}

      {screen === 'signup' && (
        <>
          <Text style={styles.heading}>Create Account</Text>
          <Text style={styles.subtitle}>Join TaskMate today!</Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Full Name"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Email Address"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Password"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
          />

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Confirm Password"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={handleSignup}
          >
            <Text style={styles.buttonText}>Sign Up</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => setScreen('login')}
          >
            <Text style={styles.secondaryText}>
              Already have an account? Login
            </Text>
          </TouchableOpacity>
        </>
      )}

      {screen === 'home' && (
        <>
          <Text style={styles.heading}>Hello, Student!</Text>
          <Text style={styles.subtitle}>
            Welcome to your productivity space
          </Text>

          <View style={styles.cards}>
            <View style={styles.card}>
              <Text style={styles.number}>{tasks.length}</Text>
              <Text>Total Tasks</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.number}>{completed}</Text>
              <Text>Completed</Text>
            </View>
            <View style={styles.card}>
              <Text style={styles.number}>{pending}</Text>
              <Text>Pending</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Dashboard</Text>

          <MenuButton
  title="📝 My Tasks"
  onPress={() => setScreen('tasks')}
  styles={styles}
/>
          <MenuButton
  title="⏰ Smart Reminders"
  onPress={() => setScreen('reminders')}
  styles={styles}
/>
          <MenuButton
  title="📊 Progress Tracking"
  onPress={() => setScreen('progress')}
  styles={styles}
/>
          <MenuButton
  title="🤖 AI Assistant"
  onPress={() => setScreen('ai')}
  styles={styles}
/>

          <TouchableOpacity
            style={styles.secondaryButton}
            onPress={() => {
              setEmail('');
              setPassword('');
              setScreen('login');
            }}
          >
            <Text style={styles.secondaryText}>Logout</Text>
          </TouchableOpacity>
        </>
      )}

      {screen === 'tasks' && (
        <>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Back to Home</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>My Tasks 📝</Text>
          <Text style={styles.subtitle}>
            Manage your daily activities
          </Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Enter a new task"
            value={taskName}
            onChangeText={setTaskName}
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={addTask}
          >
            <Text style={styles.buttonText}>+ Add Task</Text>
          </TouchableOpacity>

          <Text style={styles.sectionTitle}>Your Task List</Text>

          {tasks.map(task => (
            <TouchableOpacity
              key={task.id}
              style={styles.taskCard}
              onPress={() => toggleTask(task.id)}
            >
              <Text style={styles.taskIcon}>
                {task.done ? '✅' : '⬜'}
              </Text>
              <Text
                style={[
                  styles.taskText,
                  task.done && styles.completedText
                ]}
              >
                {task.title}
              </Text>
            </TouchableOpacity>
          ))}
        </>
      )}

      {screen === 'reminders' && (
        <>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Back to Home</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Smart Reminders ⏰</Text>
          <Text style={styles.subtitle}>
            All your tasks in one place
          </Text>
          <Text style={styles.sectionTitle}>Your Reminders</Text>

          {tasks.length === 0 ? (
            <Text style={styles.subtitle}>
              No reminders yet. Add a task first!
            </Text>
          ) : (
            tasks.map(task => (
              <TouchableOpacity
                key={task.id}
                style={styles.taskCard}
                onPress={() => toggleTask(task.id)}
              >
                <Text style={styles.taskIcon}>
                  {task.done ? '✅' : '⏰'}
                </Text>
                <View style={styles.reminderInfo}>
                  <Text
                    style={[
                      styles.taskText,
                      task.done && styles.completedText
                    ]}
                  >
                    {task.title}
                  </Text>
                  <Text style={styles.status}>
                    {task.done ? 'Completed' : 'Pending'}
                  </Text>
                </View>
              </TouchableOpacity>
            ))
          )}

          <Text style={styles.subtitle}>
            Complete tasks to update your reminder status.
          </Text>
        </>
      )}

      {screen === 'progress' && (
        <>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Back to Home</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>Progress Tracking 📊</Text>
          <Text style={styles.subtitle}>Your study progress</Text>

          <View style={styles.card}>
            <Text style={styles.number}>{tasks.length}</Text>
            <Text>Total Tasks</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.number}>{completed}</Text>
            <Text>Completed Tasks</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.number}>{pending}</Text>
            <Text>Pending Tasks</Text>
          </View>

          <Text style={styles.sectionTitle}>
            Keep up the good work!
          </Text>
        </>
      )}
      {screen === 'ai' && (
        <>
          <TouchableOpacity onPress={() => setScreen('home')}>
            <Text style={styles.back}>← Back to Home</Text>
          </TouchableOpacity>

          <Text style={styles.heading}>AI Study Assistant 🤖</Text>
          <Text style={styles.subtitle}>
            Ask questions and get study help
          </Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Enter your study question"
            value={question}
            onChangeText={setQuestion}
            multiline
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={askQuestion}
          >
            <Text style={styles.buttonText}>Get Study Help</Text>
          </TouchableOpacity>

          {studyAnswer !== '' && (
            <View style={styles.answerCard}>
              <Text style={styles.answerTitle}>Study Help</Text>
              <Text style={styles.answerText}>{studyAnswer}</Text>
            </View>
          )}

          <Text style={styles.sectionTitle}>
            Priority-Based Study Planner 📚
          </Text>

          <Text style={styles.helperText}>
            Enter subjects separated by commas.
          </Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Example: Python, DBMS, Maths"
            value={subjects}
            onChangeText={setSubjects}
          />

          <Text style={styles.helperText}>
            Enter difficulty levels in the same order.
          </Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Difficult, Medium, Easy"
            value={subjectDifficulties}
            onChangeText={setSubjectDifficulties}
          />

          <Text style={styles.helperText}>
            Difficult = 3 points | Medium = 2 points | Easy = 1 point
          </Text>

          <TextInput
            {...inputProps}
            style={styles.input}
            placeholder="Available study hours (e.g. 3)"
            value={studyHours}
            onChangeText={setStudyHours}
            keyboardType="numeric"
          />

          <TouchableOpacity
            style={styles.primaryButton}
            onPress={createStudyPlan}
          >
            <Text style={styles.buttonText}>
              Create Priority Study Plan
            </Text>
          </TouchableOpacity>

          {studyPlan !== '' && (
            <View style={styles.answerCard}>
              <Text style={styles.answerTitle}>Your Study Plan</Text>
              <Text style={styles.answerText}>{studyPlan}</Text>
            </View>
          )}

          <Text style={styles.note}>
            Note: This version uses stored study information and
            simple planning logic. It does not generate answers
            like ChatGPT.
          </Text>
        </>
      )}
           

         

      <Text style={styles.footer}>TaskMate © 2026</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F6FC',
  },
  content: {
    padding: 22,
    paddingTop: 55,
  },
  header: {
    alignItems: 'center',
    marginBottom: 35,
  },
  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#4B55C5',
  },
  tagline: {
  fontSize: 14,
  color: '#777',
  marginTop: 5,
},
heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#252A55',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#777',
    marginBottom: 25,
  },
  helperText: {
    fontSize: 13,
    color: '#777',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
   borderColor: '#E0E3F0',
borderRadius: 12,
padding: 15,
marginBottom: 15,
fontSize: 15,
color: '#252A55',
},
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
  },
  forgot: {
    color: '#4B55C5',
    textAlign: 'right',
    marginBottom: 20,
  },
  primaryButton: {
    backgroundColor: '#4B55C5',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 15,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  secondaryButton: {
    padding: 14,
    alignItems: 'center',
    marginBottom: 15,
  },
  secondaryText: {
    color: '#4B55C5',
    fontSize: 14,
    fontWeight: '600',
  },
  cards: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 4,
    marginBottom: 12,
  },
  number: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#4B55C5',
    marginBottom: 5,
  },
  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#252A55',
    marginBottom: 15,
    marginTop: 10,
  },
  menuCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 13,
  },
  menuText: {
    fontSize: 16,
    color: '#252A55',
    fontWeight: '600',
  },
  back: {
    color: '#4B55C5',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 25,
  },
  taskCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
  },
  taskIcon: {
    fontSize: 18,
    marginRight: 12,
  },
  taskText: {
    fontSize: 15,
    color: '#252A55',
    flex: 1,
  },
  reminderInfo: {
    flex: 1,
  },
  status: {
    fontSize: 12,
    color: '#4B55C5',
    marginTop: 5,
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: '#999999',
  },
  answerCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 12,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#E0E3F0',
  },
  answerTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4B55C5',
    marginBottom: 10,
  },
  answerText: {
    fontSize: 15,
    color: '#252A55',
    lineHeight: 23,
  },
  note: {
    fontSize: 12,
    color: '#888888',
    lineHeight: 19,
    marginTop: 5,
    marginBottom: 15,
  },
  footer: {
    textAlign: 'center',
    color: '#999999',
    marginTop: 30,
    marginBottom: 20,
  },
});
