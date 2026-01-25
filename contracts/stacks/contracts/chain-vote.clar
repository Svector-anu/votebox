
;; ChainVote
;; Contracts v4

(define-map Proposals
    uint
    {
        description: (string-utf8 256),
        votes-yes: uint,
        votes-no: uint,
        end-height: uint
    }
)

(define-map Votes
    { proposal-id: uint, voter: principal }
    bool
)

(define-data-var next-proposal-id uint u0)

(define-constant err-not-found (err u100))
(define-constant err-already-voted (err u101))
(define-constant err-voting-closed (err u102))

(define-public (create-proposal (description (string-utf8 256)))
    (let
        (
            (id (var-get next-proposal-id))
        )
        (map-set Proposals id {
            description: description,
            votes-yes: u0,
            votes-no: u0,
            end-height: (+ block-height u100)
        })
        (var-set next-proposal-id (+ id u1))
        (ok id)
    )
)

(define-public (vote (proposal-id uint) (support bool))
    (let
        (
            (proposal (unwrap! (map-get? Proposals proposal-id) err-not-found))
            (voted (map-get? Votes { proposal-id: proposal-id, voter: tx-sender }))
        )
        (asserts! (is-none voted) err-already-voted)
        (asserts! (< block-height (get end-height proposal)) err-voting-closed)
        
        (map-set Votes { proposal-id: proposal-id, voter: tx-sender } true)
        
        (if support
            (map-set Proposals proposal-id (merge proposal { votes-yes: (+ (get votes-yes proposal) u1) }))
            (map-set Proposals proposal-id (merge proposal { votes-no: (+ (get votes-no proposal) u1) }))
        )
        (ok true)
    )
)
