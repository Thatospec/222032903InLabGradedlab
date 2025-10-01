import React,{useEffect, useState,createContext,useContext,useRef} from "react";
import {Text,View,FlatList,TouchOpacity,TextInput, Button, Alert, StyleSheet} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs';
import {createStackNavigator} from '@react-navigation/stack';