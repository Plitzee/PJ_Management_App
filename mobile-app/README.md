# TaskFlow Mobile (Expo + TypeScript)

## 1) Cấu trúc project

```txt
mobile-app/
  App.tsx
  app.json
  babel.config.js
  package.json
  tsconfig.json
  src/
    components/
      AppButton.tsx
      AppTextInput.tsx
      EmptyState.tsx
      ErrorState.tsx
      LoadingState.tsx
      ScreenContainer.tsx
      TaskCard.tsx
    mock/
      tasks.ts
      users.ts
    models/
      Task.ts
      User.ts
    navigation/
      AppNavigator.tsx
      AuthStack.tsx
      MainTabs.tsx
      types.ts
    screens/
      DetailScreen.tsx
      HomeScreen.tsx
      LoginScreen.tsx
      ProfileScreen.tsx
      RegisterScreen.tsx
      SettingsScreen.tsx
      SplashScreen.tsx
    services/
      authService.ts
      mockApi.ts
      taskService.ts
    store/
      authStore.ts
    theme/
      colors.ts
    utils/
      delay.ts
```

## 2) Package cần cài

Đã khai báo trong `package.json`:
- expo
- react, react-native
- @react-navigation/native
- @react-navigation/native-stack
- @react-navigation/bottom-tabs
- react-native-safe-area-context
- react-native-screens
- react-native-gesture-handler
- @tanstack/react-query
- zustand
- typescript
- babel-plugin-module-resolver

## 3) Dữ liệu mẫu + Mock API

- User mẫu: `src/mock/users.ts`
  - `admin@taskflow.dev`
  - `user@taskflow.dev`
- Task mẫu: `src/mock/tasks.ts`
- Mock API: `src/services/mockApi.ts`

## 4) Hướng dẫn chạy trong VS Code

```bash
cd mobile-app
npm install
npm run start
```

Mở bằng Expo Go trên điện thoại hoặc emulator.

## 5) Chức năng đã có

- Splash
- Login / Register
- Home (list, search, filter)
- Detail (update, delete)
- Profile
- Settings
- CRUD task bằng mock API
- Loading / Empty / Error state
- Navigation đầy đủ

## 6) Tài khoản test nhanh

- Email: `user@taskflow.dev`
- Password: `1234`

(hoặc đăng ký tài khoản mới tại màn Register)
