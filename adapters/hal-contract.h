#ifndef ZVM_HAL_CONTRACT_H
#define ZVM_HAL_CONTRACT_H

#include <stddef.h>
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif

typedef enum {
  ZVM_OK = 0,
  ZVM_ERR_IO = -1,
  ZVM_ERR_FULL = -2,
  ZVM_ERR_AUTH = -3,
  ZVM_ERR_EXPIRED = -4
} zvm_status_t;

typedef struct {
  uint64_t (*now_ms)(void *ctx);
  zvm_status_t (*send_frame)(void *ctx, const uint8_t *buf, size_t len);
  zvm_status_t (*recv_frame)(void *ctx, uint8_t *buf, size_t cap, size_t *out_len);
  zvm_status_t (*sign_ed25519)(void *ctx, const uint8_t *msg, size_t msg_len, uint8_t sig_out[64]);
  void *ctx;
} zvm_hal_t;

#ifdef __cplusplus
}
#endif

#endif
