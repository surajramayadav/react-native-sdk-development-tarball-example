#import "HelloWorldModule.h"

@implementation HelloWorldModule

RCT_EXPORT_MODULE();

RCT_EXPORT_METHOD(sayHello)
{
  NSLog(@"Hello from iOS!");
}

@end
