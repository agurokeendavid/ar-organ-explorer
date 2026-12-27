import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { AboutScreen } from '../../screens/About/AboutScreen';
import { AchievementsScreen } from '../../screens/Achievements/AchievementsScreen';
import { ActivityScreen } from '../../screens/Activity/ActivityScreen';
import { ARScanScreen } from '../../screens/ARScan/ARScanScreen';
import { HomeScreen } from '../../screens/Home/HomeScreen';
import { LessonScreen } from '../../screens/Lesson/LessonScreen';
import { LessonsScreen } from '../../screens/Lessons/LessonsScreen';
import { EditNameScreen } from '../../screens/Name/EditNameScreen';
import { NewNameScreen } from '../../screens/Name/NewNameScreen';
import { ProgressScreen } from '../../screens/Progress/ProgressScreen';
import { QuizScreen } from '../../screens/Quiz/QuizScreen';
import { ResultsScreen } from '../../screens/Results/ResultsScreen';
import { TutorScreen } from '../../screens/Tutor/TutorScreen';
import { VideosScreen } from '../../screens/Videos/VideosScreen';
import { ViewerScreen } from '../../screens/Viewer/ViewerScreen';
import { WelcomeScreen } from '../../screens/Welcome/WelcomeScreen';
import { WhoScreen } from '../../screens/Who/WhoScreen';
import { useProfiles } from '../providers/ProfileProvider';
import { RootStackParamList } from './types';

const Stack = createNativeStackNavigator<RootStackParamList>();

/** Before a pupil is chosen: Get started, or "Who is learning?" on a tablet with pupils. */
export function IntroNavigator() {
  const { profiles } = useProfiles();

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName={profiles.length > 0 ? 'Who' : 'Welcome'}
    >
      <Stack.Screen name="Welcome" component={WelcomeScreen} />
      <Stack.Screen name="Who" component={WhoScreen} />
      <Stack.Screen name="NewName" component={NewNameScreen} />
    </Stack.Navigator>
  );
}

export function PupilNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="Home"
    >
      <Stack.Screen name="Home" component={HomeScreen} />
      <Stack.Screen name="Lessons" component={LessonsScreen} />
      <Stack.Screen name="Lesson" component={LessonScreen} />
      <Stack.Screen name="Activity" component={ActivityScreen} />
      <Stack.Screen name="ARScan" component={ARScanScreen} />
      <Stack.Screen name="Viewer" component={ViewerScreen} />
      <Stack.Screen name="Quiz" component={QuizScreen} />
      <Stack.Screen name="Results" component={ResultsScreen} />
      <Stack.Screen name="Progress" component={ProgressScreen} />
      <Stack.Screen name="Achievements" component={AchievementsScreen} />
      <Stack.Screen name="EditName" component={EditNameScreen} />
      <Stack.Screen name="Tutor" component={TutorScreen} />
      <Stack.Screen name="Videos" component={VideosScreen} />
      <Stack.Screen name="About" component={AboutScreen} />
    </Stack.Navigator>
  );
}
