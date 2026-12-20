import { router } from 'expo-router';
import { X } from 'lucide-react-native';

import { ScreenContainer } from '@/components/layout/screen-container';
import { ScreenHeader } from '@/components/layout/screen-header';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Icon } from '@/components/ui/icon';
import { Text } from '@/components/ui/text';

export default function AmalModalScreen() {
  return (
    <ScreenContainer>
      <ScreenHeader
        title="Add Amal"
        subtitle="Modal Route Skeleton"
        rightAction={
          <Button
            size="icon"
            variant="secondary"
            onPress={() => router.back()}
            accessibilityLabel="Close modal"
          >
            <Icon as={X} size="md" color="secondaryForeground" />
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <Badge variant="muted">
            <Text>Step 8</Text>
          </Badge>
          <CardTitle>Custom Amal Form</CardTitle>
          <CardDescription>
            React Hook Form + Zod validation and SQLite save/edit/archive actions will be built here in Step 8.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button variant="outline" onPress={() => router.back()}>
            <Text>Close</Text>
          </Button>
        </CardContent>
      </Card>
    </ScreenContainer>
  );
}
