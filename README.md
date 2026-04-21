# FitFlow MVP

MVP мобильного фитнес-приложения на **React Native + Expo + TypeScript** с UX-механикой свайпов как в dating apps.

## Стек
- Expo + React Native
- TypeScript
- Expo Router
- Zustand + AsyncStorage (persist)
- react-native-gesture-handler
- react-native-reanimated
- Локальные mock-данные (JSON), без backend

## Установка и запуск
```bash
npm install
npm run start
```

Дополнительно:
```bash
npm run ios
npm run android
npm run web
npm run typecheck
```

## Структура
```txt
src/
  app/
    index.tsx       # setup экран
    swipe.tsx       # свайпы карточек
    plan.tsx        # итоговый план
  components/
  data/
    exercises.json  # seed mock-данные (30 упражнений)
  store/
    useWorkoutStore.ts
  utils/
    filters.ts
    scoring.ts
    planner.ts
  types/
  theme/
```

## Где лежат mock-данные
`src/data/exercises.json`.

### Как менять seed exercises
1. Открыть `src/data/exercises.json`.
2. Добавить/обновить элементы по типу `Exercise` из `src/types/exercise.ts`.
3. Убедиться, что `category`, `level`, `equipment`, `goals`, `bodyFocus` заполнены корректно.

## Как работает фильтрация
`src/utils/filters.ts`:
- совпадение по уровню;
- совпадение по инвентарю;
- совпадение по цели;
- совпадение по body focus;
- попадание в разумный диапазон длительности.

После фильтрации карточки сортируются score-моделью из `src/utils/scoring.ts`:
- +2 за совпадение цели;
- +2 за совпадение body focus;
- +1 за точный уровень;
- +1 за совпадение equipment;
- затем лёгкое перемешивание.

## Как работает генерация плана
`src/utils/planner.ts`:
- план строится из liked карточек;
- добавляется 1 warmup (если есть);
- основа из `main` + `core`;
- добавляется 1 cooldown (если есть);
- стремление к целевой длительности по выбранному диапазону;
- базовый контроль разнообразия мышечных групп;
- защита от 3 подряд одинаковых primary muscle.

## Ограничения MVP
- без backend/авторизации/подписок;
- без таймера, видео и трекинга прогресса;
- без AI-модели рекомендаций (только локальная фильтрация);
- кнопка «Начать тренировку» пока заглушка.
